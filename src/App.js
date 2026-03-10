import React, { useState } from "react";
import ToggleView from "./components/ToggleView";
import DateDropdown from "./components/DateDropdown";
import StrategyCards from "./components/StrategyCards";
import { dateArray } from "./data/data";

function App() {

  const [selectedView, setSelectedView] = useState("Bullish")
  const [selectedDate, setSelectedDate] = useState(dateArray[0])

  return (

    <div className="container">

      <ToggleView
        selectedView={selectedView}
        setSelectedView={setSelectedView}
      />

      <DateDropdown
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />

      <StrategyCards
        selectedView={selectedView}
        selectedDate={selectedDate}
      />

    </div>

  )

}

export default App