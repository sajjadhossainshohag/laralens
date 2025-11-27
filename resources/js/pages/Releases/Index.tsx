import { Release } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { format } from 'date-fns';

export default function Index({ releases }: { releases: Release[] }) {
    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            <Head title="Laravel Releases" />

            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
                        <span className="block text-red-600 xl:inline">Laravel</span>{' '}
                        <span className="block xl:inline">Releases</span>
                    </h1>
                    <p className="mx-auto mt-3 max-w-md text-base text-gray-500 sm:text-lg md:mt-5 md:max-w-3xl md:text-xl">
                        Explore the latest Laravel versions and their new features with AI-generated examples.
                    </p>
                </div>

                <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {releases.map((release) => (
                        <Link
                            key={release.id}
                            href={route('releases.show', release.id)}
                            className="flex flex-col overflow-hidden rounded-lg bg-white shadow-lg transition-shadow hover:shadow-xl"
                        >
                            <div className="flex-1 p-6">
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-0.5 text-sm font-medium text-red-800">
                                        {release.tag_name}
                                    </span>
                                    <span className="text-sm text-gray-500">
                                        {format(new Date(release.published_at), 'MMM d, yyyy')}
                                    </span>
                                </div>
                                <div className="mt-4">
                                    <h3 className="text-xl font-semibold text-gray-900">
                                        {release.name}
                                    </h3>
                                    <p className="mt-3 text-base text-gray-500 line-clamp-3">
                                        {release.body}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-6 py-4">
                                <div className="flex items-center text-sm font-medium text-red-600 hover:text-red-500">
                                    View Features
                                    <span aria-hidden="true" className="ml-1">
                                        &rarr;
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
