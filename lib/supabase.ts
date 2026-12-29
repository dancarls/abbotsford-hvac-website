
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Next 14 cached GET fetch() by default. Next 15 defaults to no-store, so keep
// the previous GET/HEAD caching unless a caller already set cache explicitly.
function fetchWithPreviousCacheDefault(input: RequestInfo | URL, init?: RequestInit) {
    const method = (
        init?.method ??
        (typeof Request !== 'undefined' && input instanceof Request ? input.method : 'GET')
    ).toUpperCase();

    if ((method === 'GET' || method === 'HEAD') && init?.cache == null) {
        return fetch(input, { ...init, cache: 'force-cache' });
    }

    return fetch(input, init);
}

// Create a mock client if credentials are missing to prevent app-wide crashes
// Components should check if the client is valid before making calls
export const supabase = (supabaseUrl && supabaseAnonKey)
    ? createClient(supabaseUrl, supabaseAnonKey, {
        global: { fetch: fetchWithPreviousCacheDefault },
    })
    : {
        from: () => ({
            select: () => ({
                eq: () => ({
                    single: () => Promise.resolve({ data: null, error: new Error('Supabase credentials missing') }),
                    order: () => Promise.resolve({ data: [], error: new Error('Supabase credentials missing') })
                }),
                order: () => Promise.resolve({ data: [], error: new Error('Supabase credentials missing') })
            }),
            insert: () => Promise.resolve({ data: null, error: new Error('Supabase credentials missing') }),
            update: () => Promise.resolve({ data: null, error: new Error('Supabase credentials missing') }),
            delete: () => Promise.resolve({ data: null, error: new Error('Supabase credentials missing') })
        }),
        auth: {
            getSession: () => Promise.resolve({ data: { session: null }, error: null }),
            onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => { } } } })
        }
    } as any;
