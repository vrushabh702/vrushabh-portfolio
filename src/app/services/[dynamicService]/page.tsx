import { useRouter } from "next/router"

// Dynamic route page for /service/[dynamicSlugbase]
interface ServicePageProps {
  params: {
    dynamicSlugbase: string
  }
}

export default function ServicePage({ params }: ServicePageProps) {
  const { dynamicSlugbase } = params

  const router = useRouter()

  const handleRedirect = (path: string) => {
    router.push(path)
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-blue-600">
          Welcome Service {dynamicSlugbase} Pages!
        </h1>
        <p className="text-gray-600 text-xl mt-2">Slug: {dynamicSlugbase}</p>
      </div>

      <div className="flex space-x-4 mb-8">
        <button
          className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 transition"
          onClick={() => handleRedirect("/")}
        >
          Get Started
        </button>
        <button
          className="bg-yellow-400 text-white px-6 py-2 rounded hover:bg-yellow-500 transition"
          onClick={() => handleRedirect("/")}
        >
          Learn More
        </button>
        <button
          className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 transition"
          onClick={() => handleRedirect("/")}
        >
          Contact Us
        </button>
      </div>

      <div className="max-w-md w-full">
        <div className="bg-blue-100 text-blue-800 px-4 py-3 rounded text-center">
          These pages are under construction. Do not test this page. Thank you.
        </div>
      </div>
    </div>
  )
}
