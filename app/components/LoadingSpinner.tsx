export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-16">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-nextjs-blue-600"></div>
      <span className="ml-4 text-nextjs-gray-600 text-lg">Carregando dados impressionantes...</span>
    </div>
  )
}