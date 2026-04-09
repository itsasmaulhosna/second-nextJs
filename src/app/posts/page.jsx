import Post from "@/component/Post";
import { Suspense } from "react";


const Postpage = () => {
    const postPromise=fetch('https://jsonplaceholder.typicode.com/posts').then(res=>res.json())

    return (
        <div>
            <Suspense fallback={<h2 className="text-2xl font-bold">Loading...</h2>}>
                <Post postPromise={postPromise}/>
            </Suspense>
        </div>
    );
};

export default Postpage;