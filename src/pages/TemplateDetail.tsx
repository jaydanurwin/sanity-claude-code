import Layout from "../layouts/Layout.js";
import { getTemplateBySlug, urlFor } from "../lib/sanityClient.js";
import { portableTextToHTML } from "../lib/portableText.js";

interface TemplateDetailProps {
  slug: string;
}

export async function TemplateDetail({ slug }: TemplateDetailProps) {
  const template = await getTemplateBySlug(slug);
  const descriptionHTML = template?.description ? await portableTextToHTML(template.description) : null;

  if (!template) {
    return (
      <Layout>
        <main class="max-w-screen-xl min-h-screen mx-auto px-4 py-16 font-sans">
          <div class="text-center">
            <h1 class="text-4xl font-bold mb-4">Template Not Found</h1>
            <p class="text-gray-600 mb-8">The template you're looking for doesn't exist.</p>
            <a href="/" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Back to Home
            </a>
          </div>
        </main>
      </Layout>
    );
  }

  return (
    <Layout>
      <main class="max-w-screen-xl min-h-screen mx-auto px-4 py-16 font-sans">
        {/* Header */}
        <div class="mb-8">
          <a href="/" class="text-blue-600 hover:text-blue-800 mb-4 inline-block">
            ← Back to Templates
          </a>
          <h1 class="text-4xl font-bold mb-4">{template.title}</h1>
          {template.categories && template.categories.length > 0 && (
            <div class="flex flex-wrap gap-2 mb-6">
              {template.categories.map((category: string, index: number) => (
                <span key={index} class="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                  {category}
                </span>
              ))}
            </div>
          )}
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Gallery */}
          {template.gallery && template.gallery.length > 0 && (
            <div>
              <h2 class="text-2xl font-bold mb-6">Gallery</h2>
              <div class="space-y-6">
                {template.gallery.map((image: any, index: number) => (
                  <div key={index} class="rounded-lg overflow-hidden shadow-lg">
                    <img
                      src={urlFor(image.asset).width(600).height(400).url()}
                      alt={image.alt || `${template.title} - Image ${index + 1}`}
                      class="w-full h-auto"
                    />
                    {image.caption && (
                      <div class="p-4 bg-gray-50">
                        <p class="text-sm text-gray-600">{image.caption}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Features & Description */}
          <div>
            {template.features && template.features.length > 0 && (
              <div class="mb-8">
                <h2 class="text-2xl font-bold mb-6">Features</h2>
                <div class="space-y-4">
                  {template.features.map((feature: any, index: number) => (
                    <div key={index} class="bg-white p-6 rounded-lg shadow-md border">
                      <div class="flex items-start gap-3">
                        {feature.icon && (
                          <span class="text-2xl">{feature.icon}</span>
                        )}
                        <div>
                          <h3 class="text-lg font-semibold mb-2">{feature.title}</h3>
                          {feature.description && (
                            <p class="text-gray-600">{feature.description}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {descriptionHTML && (
              <div>
                <h2 class="text-2xl font-bold mb-6">Description</h2>
                <div class="prose max-w-none" dangerouslySetInnerHTML={{ __html: descriptionHTML }} />
              </div>
            )}
          </div>
        </div>
      </main>
    </Layout>
  );
}