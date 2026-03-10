import React from "react";

const views = ["Bullish", "Bearish", "Rangebound", "Volatile"];

function ToggleView({ selectedView, setSelectedView }) {

    return (
        <div className="toggle-container">

            {views.map((view) => (
                <button
                    key={view}
                    className={selectedView === view ? "active" : ""}
                    onClick={() => setSelectedView(view)}
                >
                    {view}
                </button>
            ))}

        </div>
    )

}

export default ToggleView;