import { Release } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { format } from 'date-fns';

export default function Show({ release }: { release: Release }) {
    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            <Head title={`${release.tag_name} - Features`} />

            <div className="bg-white shadow">
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold leading-tight text-gray-900">
                                {release.name}
                            </h1>
                            <p className="mt-1 text-sm text-gray-500">
                                Released on {format(new Date(release.published_at), 'MMMM d, yyyy')}
                            </p>
                        </div>
                        <Link
                            href={route('releases.index')}
                            className="text-sm font-medium text-red-600 hover:text-red-500"
                        >
                            &larr; Back to Releases
                        </Link>
                    </div>
                </div>
            </div>

            <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="space-y-12">
                    {release.features && release.features.length > 0 ? (
                        release.features.map((feature) => (
                            <div key={feature.id} className="overflow-hidden rounded-lg bg-white shadow">
                                <div className="border-b border-gray-200 px-4 py-5 sm:px-6">
                                    <h3 className="text-lg font-medium leading-6 text-gray-900">
                                        {feature.title}
                                    </h3>
                                    <p className="mt-1 max-w-2xl text-sm text-gray-500">
                                        {feature.description}
                                    </p>
                                </div>
                                <div className="bg-gray-900 px-4 py-5 sm:p-6">
                                    <pre className="overflow-x-auto rounded-md bg-gray-900 p-4 text-sm text-gray-100">
                                        <code>{feature.code_example}</code>
                                    </pre>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center text-gray-500">
                            No AI-generated features found for this release yet.
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
