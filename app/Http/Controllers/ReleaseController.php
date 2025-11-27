<?php

namespace App\Http\Controllers;

use App\Models\Release;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReleaseController extends Controller
{
    public function index()
    {
        $releases = Release::orderBy('published_at', 'desc')->get();

        return Inertia::render('Releases/Index', [
            'releases' => $releases,
        ]);
    }

    public function show(Release $release)
    {
        $release->load('features');

        return Inertia::render('Releases/Show', [
            'release' => $release,
        ]);
    }
}
