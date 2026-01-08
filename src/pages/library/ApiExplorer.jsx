import { useState, useEffect } from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ApiExplorer() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('https://dummyjson.com/quotes?limit=9');
            if (!response.ok) throw new Error("Failed to fetch data");
            const data = await response.json();
            // Add artificial delay to show loading state better
            await new Promise(r => setTimeout(r, 1000));
            setPosts(data.quotes);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        API Explorer
                    </h1>
                    <p className="text-muted-foreground">Experimenting with Async, Await, and Fetch API.</p>
                </div>
                <Button onClick={fetchData} disabled={loading} variant="outline">
                    <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} /> Refresh Data
                </Button>
            </div>

            {loading && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="glass-card p-6 h-40 animate-pulse flex flex-col gap-4">
                            <div className="h-4 bg-muted rounded w-3/4" />
                            <div className="h-4 bg-muted rounded w-1/2" />
                            <div className="mt-auto h-3 bg-muted rounded w-1/4" />
                        </div>
                    ))}
                </div>
            )}

            {error && (
                <div className="p-8 border border-destructive/50 bg-destructive/10 rounded-xl text-center">
                    <h3 className="text-destructive font-bold mb-2">Error Loading Data</h3>
                    <p className="text-sm text-muted-foreground">{error}</p>
                    <Button onClick={fetchData} size="sm" className="mt-4" variant="destructive">Try Again</Button>
                </div>
            )}

            {!loading && !error && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <div key={post.id} className="glass-card p-6 flex flex-col transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10">
                            <div className="text-4xl text-primary/20 font-serif font-bold mb-2">"</div>
                            <p className="flex-1 font-medium text-lg leading-relaxed relative z-10">
                                {post.quote}
                            </p>
                            <p className="mt-4 text-sm text-accent font-bold text-right">— {post.author}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
