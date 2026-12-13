import {
  CodeSamplePreview,
  CreditLimitField,
  IpAllowlistField,
  KeysPreview,
  ModelAllowlistField,
  ModelsPreview,
  RateLimitFields,
  TopupPreview,
  UsageLogPreview,
} from './dashboard'
import ShadowScope from './ShadowScope'

// Pratinjau komponen dashboard asli (data statis) untuk kartu fitur di landing.
// Dipakai ulang di halaman lain: <DashVisual name="keys" dark />.
export type DashName =
  | 'usage-log'
  | 'keys'
  | 'qris'
  | 'free'
  | 'endpoint'
  | 'credit'
  | 'models'
  | 'ip'
  | 'rpm'

const CAP: Record<DashName, string> = {
  'usage-log': 'max-h-[25rem]',
  keys: 'max-h-[25rem]',
  qris: 'max-h-[25rem]',
  free: 'max-h-[11rem]',
  endpoint: 'max-h-[13rem]',
  credit: '',
  models: '',
  ip: '',
  rpm: '',
}

function Inner({ name }: { name: DashName }) {
  switch (name) {
    case 'usage-log':
      return <UsageLogPreview />
    case 'keys':
      return <KeysPreview compact />
    case 'qris':
      return <TopupPreview />
    case 'free':
      return <ModelsPreview />
    case 'endpoint':
      return <CodeSamplePreview />
    case 'credit':
      return <CreditLimitField />
    case 'models':
      return <ModelAllowlistField />
    case 'ip':
      return <IpAllowlistField />
    case 'rpm':
      return <RateLimitFields />
  }
}

export function DashVisual({ name, dark = false, fill = false, natural = false }: { name: DashName; dark?: boolean; fill?: boolean; natural?: boolean }) {
  return (
    <ShadowScope
      dark={dark}
      className={fill ? 'pointer-events-auto absolute inset-0 z-30' : 'pointer-events-auto relative z-30 w-full max-w-full'}
      rootClassName={
        'w-full max-w-full overflow-y-auto overflow-x-auto rounded-xl p-3 text-left text-sm [scrollbar-width:thin] ' +
        (fill ? 'h-full' : natural ? '' : CAP[name])
      }
    >
      <Inner name={name} />
    </ShadowScope>
  )
}

export const isDashName = (n: string): n is DashName => n in CAP
