const { accountJid, phoneJid, participantJids, phoneLidMappings, authorizeCommand, groupRoles } = require('./authorization');

// Normalize device-qualified addresses without discarding their namespace.
// Bare values must actually be phone numbers, never usernames with digits.
function normalizeJid(value) {
    if (typeof value !== 'string') return '';
    const jid = value.split('/')[0];
    return accountJid(jid) ||
        (/^[^@\s:]+@(?:g\.us|newsletter|broadcast)$/.test(jid) ? jid : '') ||
        phoneJid(jid) || '';
}

async function accountAliases(client, value) {
    const jid = accountJid(value);
    const aliases = new Set(jid ? [jid] : []);
    if (!jid) return aliases;
    const mapping = client.signalRepository?.lidMapping;
    try {
        const alternate = jid.endsWith('@lid')
            ? phoneJid(await mapping?.getPNForLID?.(jid))
            : (await phoneLidMappings(client, [jid]))[0]?.lid;
        if (alternate && (jid.endsWith('@lid') || alternate.endsWith('@lid'))) aliases.add(alternate);
    } catch {
        // Failed lookup does not invent an alias or prevent native-JID use.
    }
    return aliases;
}

async function findParticipant(client, metadata, value) {
    const jid = accountJid(value);
    if (!jid) return null;
    const participants = metadata?.participants || [];
    const exact = participants.filter(p => participantJids(p).has(jid));
    if (exact.length) return exact.length === 1 ? exact[0] : null;
    const aliases = await accountAliases(client, jid);
    if (jid.endsWith('@lid')) {
        const phones = participants.flatMap(p => [...participantJids(p)].filter(id => id.endsWith('@s.whatsapp.net')));
        for (const pair of await phoneLidMappings(client, phones)) {
            if (pair.lid === jid) aliases.add(pair.pn);
        }
    }
    const matches = participants.filter(p => [...participantJids(p)].some(id => aliases.has(id)));
    return matches.length === 1 ? matches[0] : null;
}

async function resolvePhoneJid(client, value, metadata) {
    const direct = phoneJid(value);
    if (direct) return direct;
    const aliases = await accountAliases(client, value);
    const member = metadata ? await findParticipant(client, metadata, value) : null;
    for (const id of participantJids(member)) aliases.add(id);
    const phones = [...aliases].filter(id => id.endsWith('@s.whatsapp.net'));
    return phones.length === 1 ? phones[0] : null;
}

function installAccountIdentity(client) {
    client.getJidFromLid = async value => await resolvePhoneJid(client, value) || accountJid(value);
    client.getLidFromJid = async value =>
        [...await accountAliases(client, value)].find(id => id.endsWith('@lid')) || null;
}

async function messageGroupRoles(client, metadata, key) {
    const identity = await authorizeCommand({ client, groupMetadata: metadata, key });
    return groupRoles(metadata, identity.senderJids, identity.botJids);
}

module.exports = { normalizeJid, accountAliases, findParticipant, resolvePhoneJid, installAccountIdentity, messageGroupRoles };
