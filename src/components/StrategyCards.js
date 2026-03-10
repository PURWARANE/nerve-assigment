import React from "react";
import { strategyArray } from "../data/data";

function StrategyCards({ selectedView, selectedDate }) {

    const viewData = strategyArray.find(
        (item) => item.View === selectedView
    )

    if (!viewData || !viewData.Value[selectedDate]) {
        return <p>There are no statergies for {selectedDate}</p>
    }

    const strategies = viewData.Value[selectedDate]

    const countMap = {}

    strategies.forEach((name) => {
        countMap[name] = (countMap[name] || 0) + 1
    })

    return (

        <div className="cards">

            {Object.entries(countMap).map(([name, count]) => {

                return (

                    <div className="card" key={name}>

                        <span>{name}</span>

                        <span>
                            • {count} {count === 1 ? "Strategy" : "Strategies"}
                        </span>

                    </div>

                )

            })}

        </div>

    )

}

export default StrategyCards