import React from 'react';
import process from "next/dist/build/webpack/loaders/resolve-url-loader/lib/postcss";

async  function Todos(props) {
    await wait(1000);
    return fetch (`${process.env.API_URL}/todos`).then(res => res.json()).then(data => data );
}

function wait(duration) {
    return new Promise(resolve => setTimeout(resolve, duration));
}
export default Todos;