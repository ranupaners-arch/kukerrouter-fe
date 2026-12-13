import CopyButton from './CopyButton'

/** Pill endpoint: metode + URL + salin. */
export default function EndpointBadge({ method, url }: { method: 'GET' | 'POST'; url: string }) {
  return (
    <div className="rk-dc-ep">
      <span className={'rk-dc-method rk-dc-method--' + method.toLowerCase()}>{method}</span>
      <code>{url}</code>
      <CopyButton text={url} label="Salin URL endpoint" />
    </div>
  )
}
