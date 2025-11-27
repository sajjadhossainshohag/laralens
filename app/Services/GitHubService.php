<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class GitHubService
{
    public function fetchLatestReleases()
    {
        $response = Http::withHeaders([
            'Accept' => 'application/vnd.github.v3+json',
        ])->get('https://api.github.com/repos/laravel/framework/releases');

        if ($response->failed()) {
            return [];
        }

        return $response->json();
    }
}
