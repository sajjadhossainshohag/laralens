<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class AiService
{
    public function analyzeRelease(string $body): array
    {
        // Simple heuristic to split by bullet points or headers
        // In a real scenario, we might ask AI to extract features first.
        // For now, let's ask AI to extract features AND generate examples in one go or separate steps.
        // Let's try to extract features first.

        $prompt = "Extract the key new features from the following Laravel release notes. Return a JSON array of objects with 'title' and 'description' keys. Ignore bug fixes and minor changes.\n\nRelease Notes:\n$body";

        $response = Http::withToken(config('services.openai.key'))
            ->post('https://api.openai.com/v1/chat/completions', [
                'model' => 'gpt-4o',
                'messages' => [
                    ['role' => 'system', 'content' => 'You are a Laravel expert.'],
                    ['role' => 'user', 'content' => $prompt],
                ],
                'response_format' => ['type' => 'json_object'],
            ]);

        if ($response->failed()) {
            return [];
        }

        $content = $response->json('choices.0.message.content');
        $data = json_decode($content, true);

        return $data['features'] ?? [];
    }

    public function generateExample(string $title, string $description): string
    {
        $prompt = "Generate a real-world code example for the following Laravel feature.\n\nFeature: $title\nDescription: $description\n\nProvide ONLY the code example in PHP/Laravel syntax. No markdown fences.";

        $response = Http::withToken(config('services.openai.key'))
            ->post('https://api.openai.com/v1/chat/completions', [
                'model' => 'gpt-4o',
                'messages' => [
                    ['role' => 'system', 'content' => 'You are a Laravel expert. Provide clean, modern code examples.'],
                    ['role' => 'user', 'content' => $prompt],
                ],
            ]);

        if ($response->failed()) {
            return '// Could not generate example.';
        }

        return $response->json('choices.0.message.content');
    }
}
