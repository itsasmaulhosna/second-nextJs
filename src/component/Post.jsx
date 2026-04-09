import { use } from "react";


const Post = ({ postPromise }) => {
    const posts=use(postPromise)
    return (
        <div>
            <h2 className="text-4xl font-bold text-blue-600">Post:{posts.length}</h2>
        </div>
    );
};

export default Post;