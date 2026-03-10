import React from "react";
import { dateArray } from "../data/data";

function DateDropdown({ selectedDate, setSelectedDate }) {

    return (

        <select
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
        >

            {dateArray.map((date) => (
                <option key={date} value={date}>
                    {date}
                </option>
            ))}

        </select>

    )

}

export default DateDropdown;