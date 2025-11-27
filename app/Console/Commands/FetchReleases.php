<?php

namespace App\Console\Commands;

use App\Models\Feature;
use App\Models\Release;
use App\Services\AiService;
use App\Services\GitHubService;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;

class FetchReleases extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:fetch-releases';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Fetch Laravel releases and generate AI examples';

    /**
     * Execute the console command.
     */
    public function handle(GitHubService $gitHubService, AiService $aiService)
    {
        $this->info('Fetching releases from GitHub...');
        $releases = $gitHubService->fetchLatestReleases();

        foreach ($releases as $releaseData) {
            $tagName = $releaseData['tag_name'];

            // Skip if already exists
            if (Release::where('tag_name', $tagName)->exists()) {
                continue;
            }

            $this->info("Processing release: $tagName");

            $release = Release::create([
                'tag_name' => $tagName,
                'name' => $releaseData['name'] ?? $tagName,
                'body' => $releaseData['body'] ?? '',
                'published_at' => Carbon::parse($releaseData['published_at']),
            ]);

            $this->info("Analyzing features for $tagName...");
            $features = $aiService->analyzeRelease($release->body);

            foreach ($features as $featureData) {
                $this->info("Generating example for feature: {$featureData['title']}");

                $example = $aiService->generateExample($featureData['title'], $featureData['description']);

                Feature::create([
                    'release_id' => $release->id,
                    'title' => $featureData['title'],
                    'description' => $featureData['description'],
                    'code_example' => $example,
                ]);
            }
        }

        $this->info('Done!');
    }
}
