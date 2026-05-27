<?php

namespace App\Services;

use App\Models\Progress;
use Carbon\Carbon;

class GamificationService
{
    public function addXP($userId, $xp)
    {
        $progress = Progress::firstOrCreate(
            ['user_id' => $userId],
            ['xp' => 0, 'level' => 1]
        );

        $progress->xp += $xp;

        // 🎯 Level logic
        $progress->level = $this->calculateLevel($progress->xp);

        // 🔥 Streak logic
        $today = Carbon::today();

        if ($progress->last_activity) {
            $last = Carbon::parse($progress->last_activity);

            if ($last->diffInDays($today) === 1) {
                $progress->streak_days += 1;
            } elseif ($last->diffInDays($today) > 1) {
                $progress->streak_days = 1;
            }
        } else {
            $progress->streak_days = 1;
        }

        $progress->last_activity = $today;
        $progress->save();

        return $progress;
    }

    private function calculateLevel($xp)
    {
        if ($xp >= 500) return 4;
        if ($xp >= 250) return 3;
        if ($xp >= 100) return 2;
        return 1;
    }
}