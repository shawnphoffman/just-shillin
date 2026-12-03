// ATProto handle verification over HTTPS (https://atproto.com/specs/handle#handle-resolution).
// Each handle is a hostname on this project that answers with the DID it belongs to.
const HANDLE_DIDS: Record<string, string> = {
	'shawn.justshillin.com': 'did:plc:urx3a5yigiv7huqo7odvoapt',
}

export function GET(request: Request) {
	const host = request.headers.get('host')?.split(':')[0].toLowerCase()
	const did = host ? HANDLE_DIDS[host] : undefined

	if (!did) {
		return new Response('Not Found', { status: 404 })
	}

	return new Response(did, {
		headers: { 'content-type': 'text/plain; charset=utf-8' },
	})
}
