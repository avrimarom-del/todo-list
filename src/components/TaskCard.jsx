import React from "react";
import "./TaskCard.css"
import Tag from "./Tag"
import deleteIcon from "../src/assets/cross-mark_274c.webp";

const TaskCard = () => {
    return(
        <article className="task_card">
            <p className="task_text">this is a sample text</p>

            <div className="task_card_bottom_line">
                <div className="task_card_tags">
                    <Tag tagName="HTML" />
                    <Tag tagName="css" />
                </div>
                <div className="task_delete">
                    <img src={deleteIcon} alt="" />
                </div>
            </div>
        </article>
    )
}

export default TaskCard;