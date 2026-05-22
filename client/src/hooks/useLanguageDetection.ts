const useLanguageDetection = () => {
  const detectLanguage = (_text: string) => {
    return 'English'
  }

  return {
    detectLanguage,
  }
}

export default useLanguageDetection