import { useFeatureFlagEnabled } from '@posthog/react';

export function useFeatureFlagEnabledPortal(flags: string): boolean;
export function useFeatureFlagEnabledPortal(flags: string[]): boolean[];
export function useFeatureFlagEnabledPortal(flags: string | string[]): boolean | boolean[] {
    if (Array.isArray(flags)) {
        const result = flags.map((flag) => {
            return !!useFeatureFlagEnabled(flag);
        });
        return result.length > 0 ? result : null;
    }
    return !!useFeatureFlagEnabled(flags);
}
