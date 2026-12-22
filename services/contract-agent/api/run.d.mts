// Types for run.mjs, which is plain JavaScript so Vercel can run it as is.

export declare function allowRun(visitor: string, now: number): boolean;
export declare function OPTIONS(request: Request): Response;
export declare function POST(request: Request): Promise<Response>;
