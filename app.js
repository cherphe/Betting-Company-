
const matches = [
  {league:"Premier League",country:"ENGLAND",sport:"football",home:"Arsenal",away:"Chelsea",h:"ARS",a:"CHE",time:"17:30",status:"upcoming",score:"— : —"},
  {league:"Premier League",country:"ENGLAND",sport:"football",home:"Liverpool",away:"Manchester City",h:"LIV",a:"MCI",time:"20:00",status:"upcoming",score:"— : —"},
  {league:"La Liga",country:"SPAIN",sport:"football",home:"Barcelona",away:"Real Madrid",h:"BAR",a:"RMA",time:"21:00",status:"upcoming",score:"— : —"},
  {league:"NBA",country:"USA",sport:"basketball",home:"LA Lakers",away:"Boston Celtics",h:"LAL",a:"BOS",time:"LIVE",status:"live",score:"82 : 79"},
  {league:"ATP Tour",country:"TENNIS",sport:"tennis",home:"Player A",away:"Player B",h:"A",a:"B",time:"14:00",status:"upcoming",score:"— : —"},
  {league:"Serie A",country:"ITALY",sport:"football",home:"Inter Milan",away:"AC Milan",h:"INT",a:"MIL",time:"FT",status:"finished",score:"2 : 1"}
];

let selectedSport="all";
let selectedTab="all";
let dayOffset=0;

const list=document.getElementById("matchList");
const empty=document.getElementById("emptyState");

function render(){
  list.innerHTML="";
  const search=document.getElementById("searchInput").value.toLowerCase();

  const filtered=matches.filter(m=>{
    const sportOk=selectedSport==="all"||m.sport===selectedSport;
    const tabOk=selectedTab==="all"||m.status===selectedTab;
    const searchOk=(m.home+" "+m.away+" "+m.league).toLowerCase().includes(search);
    return sportOk&&tabOk&&searchOk;
  });

  const groups={};
  filtered.forEach(m=>{
    if(!groups[m.league])groups[m.league]=[];
    groups[m.league].push(m);
  });

  Object.keys(groups).forEach(league=>{
    const heading=document.createElement("div");
    heading.className="league-heading";
    heading.innerHTML=`<span>🏆 &nbsp; ${league}</span><span class="league-country">${groups[league][0].country}</span>`;
    list.appendChild(heading);

    groups[league].forEach(m=>{
      const row=document.createElement("div");
      row.className="match-row";
      const status=m.status==="live"?"<span class='live-label'>● LIVE</span>":m.status==="finished"?"FULL TIME":"UPCOMING";
      row.innerHTML=`
        <div class="match-time"><strong>${m.time}</strong>${status}</div>
        <div class="match-teams">
          <div class="team-line"><span class="crest">${m.h}</span>${m.home}</div>
          <div class="team-line"><span class="crest">${m.a}</span>${m.away}</div>
        </div>
        <div class="match-score">${m.score}<small>${m.sport.toUpperCase()}</small></div>`;
      list.appendChild(row);
    });
  });

  empty.hidden=filtered.length!==0;
}

document.querySelectorAll(".sport").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".sport").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    selectedSport=btn.dataset.sport;
    render();
  });
});

document.querySelectorAll(".tab").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".tab").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    selectedTab=btn.dataset.tab;
    render();
  });
});

document.getElementById("searchToggle").addEventListener("click",()=>{
  document.getElementById("searchPanel").classList.toggle("open");
});

document.getElementById("searchInput").addEventListener("input",render);

function updateDate(){
  const date=new Date();
  date.setDate(date.getDate()+dayOffset);
  document.getElementById("dateLabel").textContent=
    date.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"}).toUpperCase();
}

document.getElementById("previousDay").addEventListener("click",()=>{
  dayOffset--;
  updateDate();
});

document.getElementById("nextDay").addEventListener("click",()=>{
  dayOffset++;
  updateDate();
});

updateDate();
render();
