import "./App.css";
import React, { useEffect } from "react";

function App() {
  const [data, setData] = React.useState([]);

  useEffect(() => {
    fetch("https://shop.solcitypoker.com/api/nfts/leaderboard")
      .then((res) => res.json())
      .then((result) => {
        console.log(result);
        setData(result);
      });
  }, []);

  return (
    <div className="App container">
      <div
        className="column-container"
        style={{ display: "flex", justifyContent: "center" }}
      >
        <h1>Weekly Leaderboard</h1>
        <input
          type="text"
          id="my-input"
          onKeyUp={myFunction}
          placeholder="Check your rank.."
        ></input>
        <table id="filter">
          <thead>
            <tr>
              <td id="rank">Rank</td>
              <td>Player</td>
              <td>Points Earned</td>
              <td>Loyalty Reward</td>
            </tr>
          </thead>
          <tbody>
            {data
              ? data.map((ele, index) => {
                  console.log(ele);
                  return (
                    <tr className="main-rows">
                      <td className={ele.level}>{index + 1}</td>
                      <td className={ele.level}>{ele.player}</td>
                      <td className={ele.level}>{ele.rake}</td>
                      <td className={ele.level}>{ele.rakeback}</td>
                    </tr>
                  );
                })
              : null}
          </tbody>
        </table>
      </div>
      <div id="key">
        <table>
          <thead>
            <tr>
              <td>Points</td>
              <td>Tier</td>
              <td>%</td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="points">15000+</td>
              <td className="Diamond">Diamond</td>
              <td className="percent">40</td>
            </tr>
            <tr>
              <td className="points">7500+</td>
              <td className="Platinum">Platinum</td>
              <td className="percent">30</td>
            </tr>
            <tr>
              <td className="points">3000+</td>
              <td className="Gold">Gold</td>
              <td className="percent">20</td>
            </tr>
            <tr>
              <td className="points">2000+</td>
              <td className="Silver">Silver</td>
              <td className="percent">10</td>
            </tr>
            <tr>
              <td className="points">Below 2000</td>
              <td className="Bronze">Bronze</td>
              <td className="percent">5</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function myFunction() {
  // Declare variables
  var input, filter, table, tr, td, i, txtValue;
  input = document.getElementById("my-input");
  filter = input.value.toUpperCase();
  table = document.getElementById("filter");
  tr = table.getElementsByTagName("tr");

  // Loop through all table rows, and hide those who don't match the search query
  for (i = 0; i < tr.length; i++) {
    td = tr[i].getElementsByTagName("td")[1];
    if (td) {
      txtValue = td.textContent || td.innerText;
      if (txtValue.toUpperCase().indexOf(filter) > -1) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }
  }
}

export default App;
