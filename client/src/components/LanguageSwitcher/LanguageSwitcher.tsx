interface Props {
  language: string
  setLanguage: (lang: string) => void
}

const LanguageSwitcher = ({
  language,
  setLanguage
}: Props) => {

  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value)}
      className="bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 outline-none"
    >
      <option value="en-US">English</option>
      <option value="hi-IN">Hindi</option>
      <option value="ta-IN">Tamil</option>
    </select>
  )
}

export default LanguageSwitcher