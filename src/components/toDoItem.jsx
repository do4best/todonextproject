import React from 'react';
import {eventBuildCompleted} from "next/dist/telemetry/events";

function ToDoItem({completed, title}) {
    return <li className={completed?"strike-through":undefined}>
        {title}
    </li>
}

export default ToDoItem;