import Layout from "../layouts/Layout.js";
import SaplingLogo from "../components/SaplingLogo.js";
import { Counter } from "../components/Counter.js";
import { getAllTemplates, urlFor } from "../lib/sanityClient.js";

export async function Home() {
  const templates = await getAllTemplates();

  return (
    <Layout>
      <main class="max-w-screen-xl min-h-screen mx-auto px-4 py-16 font-sans">
        <div class="text-center mb-12">
          <SaplingLogo width={200} height={48} />
    
          </div>

        <section class="mb-16">
          <h2 class="text-3xl font-bold text-center mb-8">Templates</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template: any) => (
              <a key={template._id} href={`/template/${template.slug.current}`} class="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                {template.gallery && template.gallery[0] && (
                  <img
                    src={urlFor(template.gallery[0].asset).width(400).height(250).url()}
                    alt={template.gallery[0].alt || template.title}
                    class="w-full h-48 object-cover"
                  />
                )}
                <div class="p-6">
                  <h3 class="text-xl font-semibold mb-2">{template.title}</h3>
                  {template.categories && template.categories.length > 0 && (
                    <div class="flex flex-wrap gap-2 mb-3">
                      {template.categories.map((category: string, index: number) => (
                        <span key={index} class="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                          {category}
                        </span>
                      ))}
                    </div>
                  )}
                  {template.features && template.features.length > 0 && (
                    <div class="text-sm text-gray-600">
                      <p class="font-medium mb-1">Features:</p>
                      <ul class="list-disc list-inside space-y-1">
                        {template.features.slice(0, 3).map((feature: any, index: number) => (
                          <li key={index}>{feature.title}</li>
                        ))}
                        {template.features.length > 3 && (
                          <li class="text-gray-500">+{template.features.length - 3} more</li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
