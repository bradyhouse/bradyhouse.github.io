import Link from 'next/link'

export const dynamicParams = false

// A catch-all segment matches any depth: /docs/a, /docs/a/b, …
export function generateStaticParams() {
  return [{ path: ['getting', 'started'] }, { path: ['a', 'b', 'c'] }, { path: ['api'] }]
}

export default async function Docs({ params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params
  return (
    <>
      <h1>Docs</h1>
      <p className="muted">
        Matched <code>[...path]</code> = <code data-testid="segments">{JSON.stringify(path)}</code>
      </p>
      <div className="card">
        Try: <Link href="/docs/getting/started">getting/started</Link> · <Link href="/docs/a/b/c">a/b/c</Link> ·{' '}
        <Link href="/docs/api">api</Link>
      </div>
    </>
  )
}
