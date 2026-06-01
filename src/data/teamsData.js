const teamsData = [
  {
    id: 1,
    name: "Mumbai Indians",
    shortName: "MI",
    color: "#005DA0",
    color2: "#D1AB3E",
    captain: "Hardik Pandya",
    homeGround: "Wankhede Stadium, Mumbai",
    titles: 5,
    logo: "🔵",
    players: [
      {
        id: 101,
        name: "Rohit Sharma",
        role: "Batsman",
        matches: 250,
        runs: 6000,
        season2025: {
          matches: 14,
          runs: 530,
          fifties: 4,
          hundreds: 1,
          pom: 2
        }
      },
      {
        id: 102,
        name: "Hardik Pandya",
        role: "All-rounder",
        matches: 130,
        runs: 2500,
        season2025: {
          matches: 14,
          runs: 310,
          fifties: 2,
          hundreds: 0,
          wickets: 12,
          threeWickets: 2,
          fiveWickets: 0,
          avgSpeed: "138.4 km/h",
          pom: 1
        }
      },
      {
        id: 103,
        name: "Jasprit Bumrah",
        role: "Bowler",
        matches: 130,
        wickets: 150,
        season2025: {
          matches: 14,
          wickets: 22,
          threeWickets: 4,
          fiveWickets: 1,
          avgSpeed: "145.8 km/h"
        }
      },
      {
        id: 104,
        name: "Suryakumar Yadav",
        role: "Batsman",
        matches: 160,
        runs: 4000,
        season2025: {
          matches: 14,
          runs: 610,
          fifties: 5,
          hundreds: 2,
          pom: 3
        }
      },
      {
        id: 105,
        name: "Ishan Kishan",
        role: "Wicketkeeper-Batsman",
        matches: 100,
        runs: 2800,
        season2025: {
          matches: 14,
          runs: 420,
          fifties: 3,
          hundreds: 0,
          pom: 1
        }
      },
    ]
  },
  {
    id: 2,
    name: "Chennai Super Kings",
    shortName: "CSK",
    color: "#FFFF3C",
    color2: "#0081E9",
    captain: "MS Dhoni",
    homeGround: "MA Chidambaram Stadium, Chennai",
    titles: 5,
    logo: "🟡",
    players: [
      {
        id: 201,
        name: "MS Dhoni",
        role: "Wicketkeeper-Batsman",
        matches: 250,
        runs: 5000,
        season2025: {
          matches: 14,
          runs: 280,
          fifties: 1,
          hundreds: 0,
          pom: 1
        }
      },
      {
        id: 202,
        name: "Ruturaj Gaikwad",
        role: "Batsman",
        matches: 80,
        runs: 2500,
        season2025: {
          matches: 14,
          runs: 580,
          fifties: 4,
          hundreds: 1,
          pom: 2
        }
      },
      {
        id: 203,
        name: "Ravindra Jadeja",
        role: "All-rounder",
        matches: 200,
        wickets: 140,
        season2025: {
          matches: 14,
          runs: 290,
          fifties: 1,
          hundreds: 0,
          wickets: 14,
          threeWickets: 3,
          fiveWickets: 0,
          avgSpeed: "105.2 km/h",
          pom: 2
        }
      },
      {
        id: 204,
        name: "Deepak Chahar",
        role: "Bowler",
        matches: 90,
        wickets: 80,
        season2025: {
          matches: 12,
          wickets: 15,
          threeWickets: 2,
          fiveWickets: 0,
          avgSpeed: "135.5 km/h"
        }
      },
      {
        id: 205,
        name: "Shivam Dube",
        role: "All-rounder",
        matches: 60,
        runs: 1200,
        season2025: {
          matches: 14,
          runs: 450,
          fifties: 3,
          hundreds: 0,
          wickets: 3,
          threeWickets: 0,
          fiveWickets: 0,
          avgSpeed: "130.2 km/h",
          pom: 1
        }
      },
    ]
  },
  {
    id: 3,
    name: "Royal Challengers Bangalore",
    shortName: "RCB",
    color: "#EC1C24",
    color2: "#2B2A29",
    captain: "Virat Kohli",
    homeGround: "M. Chinnaswamy Stadium, Bangalore",
    titles: 0,
    logo: "🔴",
    players: [
      {
        id: 301,
        name: "Virat Kohli",
        role: "Batsman",
        matches: 240,
        runs: 7500,
        season2025: {
          matches: 14,
          runs: 741,
          fifties: 5,
          hundreds: 1,
          pom: 3
        }
      },
      {
        id: 302,
        name: "Faf du Plessis",
        role: "Batsman",
        matches: 130,
        runs: 4000,
        season2025: {
          matches: 14,
          runs: 430,
          fifties: 3,
          hundreds: 0,
          pom: 1
        }
      },
      {
        id: 303,
        name: "Glenn Maxwell",
        role: "All-rounder",
        matches: 110,
        runs: 2500,
        season2025: {
          matches: 12,
          runs: 240,
          fifties: 1,
          hundreds: 0,
          wickets: 8,
          threeWickets: 1,
          fiveWickets: 0,
          avgSpeed: "96.4 km/h",
          pom: 1
        }
      },
      {
        id: 304,
        name: "Mohammed Siraj",
        role: "Bowler",
        matches: 90,
        wickets: 100,
        season2025: {
          matches: 14,
          wickets: 18,
          threeWickets: 3,
          fiveWickets: 0,
          avgSpeed: "141.2 km/h"
        }
      },
      {
        id: 305,
        name: "Dinesh Karthik",
        role: "Wicketkeeper-Batsman",
        matches: 250,
        runs: 4500,
        season2025: {
          matches: 14,
          runs: 320,
          fifties: 2,
          hundreds: 0,
          pom: 1
        }
      },
    ]
  },
  {
    id: 4,
    name: "Kolkata Knight Riders",
    shortName: "KKR",
    color: "#3A225D",
    color2: "#B3A123",
    captain: "Shreyas Iyer",
    homeGround: "Eden Gardens, Kolkata",
    titles: 3,
    logo: "🟣",
    players: [
      {
        id: 401,
        name: "Shreyas Iyer",
        role: "Batsman",
        matches: 150,
        runs: 4000,
        season2025: {
          matches: 14,
          runs: 380,
          fifties: 2,
          hundreds: 0,
          pom: 1
        }
      },
      {
        id: 402,
        name: "Andre Russell",
        role: "All-rounder",
        matches: 120,
        runs: 2800,
        season2025: {
          matches: 14,
          runs: 410,
          fifties: 3,
          hundreds: 0,
          wickets: 16,
          threeWickets: 3,
          fiveWickets: 1,
          avgSpeed: "139.8 km/h",
          pom: 3
        }
      },
      {
        id: 403,
        name: "Sunil Narine",
        role: "All-rounder",
        matches: 160,
        wickets: 180,
        season2025: {
          matches: 14,
          runs: 350,
          fifties: 2,
          hundreds: 1,
          wickets: 17,
          threeWickets: 3,
          fiveWickets: 0,
          avgSpeed: "98.5 km/h",
          pom: 3
        }
      },
      {
        id: 404,
        name: "Venkatesh Iyer",
        role: "All-rounder",
        matches: 60,
        runs: 1500,
        season2025: {
          matches: 14,
          runs: 370,
          fifties: 2,
          hundreds: 0,
          wickets: 4,
          threeWickets: 0,
          fiveWickets: 0,
          avgSpeed: "128.4 km/h",
          pom: 1
        }
      },
      {
        id: 405,
        name: "Pat Cummins",
        role: "Bowler",
        matches: 40,
        wickets: 50,
        season2025: {
          matches: 12,
          wickets: 14,
          threeWickets: 2,
          fiveWickets: 0,
          avgSpeed: "142.5 km/h"
        }
      },
    ]
  },
  {
    id: 5,
    name: "Rajasthan Royals",
    shortName: "RR",
    color: "#E91C8F",
    color2: "#2D3882",
    captain: "Sanju Samson",
    homeGround: "Sawai Mansingh Stadium, Jaipur",
    titles: 2,
    logo: "🩷",
    players: [
      {
        id: 501,
        name: "Sanju Samson",
        role: "Wicketkeeper-Batsman",
        matches: 170,
        runs: 4500,
        season2025: {
          matches: 14,
          runs: 510,
          fifties: 4,
          hundreds: 1,
          pom: 2
        }
      },
      {
        id: 502,
        name: "Jos Buttler",
        role: "Wicketkeeper-Batsman",
        matches: 100,
        runs: 3500,
        season2025: {
          matches: 14,
          runs: 480,
          fifties: 3,
          hundreds: 1,
          pom: 2
        }
      },
      {
        id: 503,
        name: "Yashasvi Jaiswal",
        role: "Batsman",
        matches: 50,
        runs: 1800,
        season2025: {
          matches: 14,
          runs: 560,
          fifties: 4,
          hundreds: 1,
          pom: 2
        }
      },
      {
        id: 504,
        name: "Trent Boult",
        role: "Bowler",
        matches: 80,
        wickets: 90,
        season2025: {
          matches: 14,
          wickets: 16,
          threeWickets: 3,
          fiveWickets: 0,
          avgSpeed: "139.2 km/h"
        }
      },
      {
        id: 505,
        name: "Ravichandran Ashwin",
        role: "All-rounder",
        matches: 190,
        wickets: 160,
        season2025: {
          matches: 14,
          runs: 120,
          fifties: 0,
          hundreds: 0,
          wickets: 13,
          threeWickets: 2,
          fiveWickets: 0,
          avgSpeed: "95.6 km/h",
          pom: 1
        }
      },
    ]
  },
  {
    id: 6,
    name: "Delhi Capitals",
    shortName: "DC",
    color: "#0078BC",
    color2: "#EF1C25",
    captain: "Rishabh Pant",
    homeGround: "Arun Jaitley Stadium, Delhi",
    titles: 0,
    logo: "🔷",
    players: [
      {
        id: 601,
        name: "Rishabh Pant",
        role: "Wicketkeeper-Batsman",
        matches: 100,
        runs: 3000,
        season2025: {
          matches: 14,
          runs: 460,
          fifties: 3,
          hundreds: 0,
          pom: 2
        }
      },
      {
        id: 602,
        name: "Prithvi Shaw",
        role: "Batsman",
        matches: 70,
        runs: 2000,
        season2025: {
          matches: 10,
          runs: 310,
          fifties: 2,
          hundreds: 0,
          pom: 1
        }
      },
      {
        id: 603,
        name: "Anrich Nortje",
        role: "Bowler",
        matches: 60,
        wickets: 75,
        season2025: {
          matches: 12,
          wickets: 17,
          threeWickets: 3,
          fiveWickets: 1,
          avgSpeed: "148.5 km/h"
        }
      },
      {
        id: 604,
        name: "Axar Patel",
        role: "All-rounder",
        matches: 150,
        wickets: 130,
        season2025: {
          matches: 14,
          runs: 240,
          fifties: 1,
          hundreds: 0,
          wickets: 11,
          threeWickets: 1,
          fiveWickets: 0,
          avgSpeed: "96.8 km/h",
          pom: 1
        }
      },
      {
        id: 605,
        name: "David Warner",
        role: "Batsman",
        matches: 180,
        runs: 5500,
        season2025: {
          matches: 14,
          runs: 390,
          fifties: 3,
          hundreds: 0,
          pom: 1
        }
      },
    ]
  },
  {
    id: 7,
    name: "Sunrisers Hyderabad",
    shortName: "SRH",
    color: "#F26522",
    color2: "#000000",
    captain: "Pat Cummins",
    homeGround: "Rajiv Gandhi Intl. Stadium, Hyderabad",
    titles: 1,
    logo: "🟠",
    players: [
      {
        id: 701,
        name: "Heinrich Klaasen",
        role: "Wicketkeeper-Batsman",
        matches: 80,
        runs: 2500,
        season2025: {
          matches: 14,
          runs: 470,
          fifties: 4,
          hundreds: 1,
          pom: 2
        }
      },
      {
        id: 702,
        name: "Travis Head",
        role: "Batsman",
        matches: 50,
        runs: 1800,
        season2025: {
          matches: 14,
          runs: 570,
          fifties: 4,
          hundreds: 1,
          pom: 3
        }
      },
      {
        id: 703,
        name: "Abhishek Sharma",
        role: "Batsman",
        matches: 40,
        runs: 1200,
        season2025: {
          matches: 14,
          runs: 480,
          fifties: 3,
          hundreds: 0,
          pom: 2
        }
      },
      {
        id: 704,
        name: "Bhuvneshwar Kumar",
        role: "Bowler",
        matches: 170,
        wickets: 175,
        season2025: {
          matches: 14,
          wickets: 15,
          threeWickets: 2,
          fiveWickets: 0,
          avgSpeed: "134.2 km/h"
        }
      },
      {
        id: 705,
        name: "Mayank Markande",
        role: "Bowler",
        matches: 40,
        wickets: 40,
        season2025: {
          matches: 10,
          wickets: 12,
          threeWickets: 1,
          fiveWickets: 0,
          avgSpeed: "94.8 km/h"
        }
      },
    ]
  },
  {
    id: 8,
    name: "Punjab Kings",
    shortName: "PBKS",
    color: "#ED1B24",
    color2: "#A7A9AC",
    captain: "Shikhar Dhawan",
    homeGround: "PCA Stadium, Mohali",
    titles: 0,
    logo: "❤️",
    players: [
      {
        id: 801,
        name: "Shikhar Dhawan",
        role: "Batsman",
        matches: 210,
        runs: 6300,
        season2025: {
          matches: 12,
          runs: 350,
          fifties: 3,
          hundreds: 0,
          pom: 1
        }
      },
      {
        id: 802,
        name: "Liam Livingstone",
        role: "All-rounder",
        matches: 60,
        runs: 1600,
        season2025: {
          matches: 12,
          runs: 320,
          fifties: 2,
          hundreds: 0,
          wickets: 6,
          threeWickets: 1,
          fiveWickets: 0,
          avgSpeed: "95.2 km/h",
          pom: 1
        }
      },
      {
        id: 803,
        name: "Arshdeep Singh",
        role: "Bowler",
        matches: 70,
        wickets: 85,
        season2025: {
          matches: 14,
          wickets: 19,
          threeWickets: 3,
          fiveWickets: 1,
          avgSpeed: "140.5 km/h"
        }
      },
      {
        id: 804,
        name: "Sam Curran",
        role: "All-rounder",
        matches: 80,
        runs: 1200,
        season2025: {
          matches: 14,
          runs: 280,
          fifties: 1,
          hundreds: 0,
          wickets: 14,
          threeWickets: 2,
          fiveWickets: 0,
          avgSpeed: "135.2 km/h",
          pom: 1
        }
      },
      {
        id: 805,
        name: "Jonny Bairstow",
        role: "Wicketkeeper-Batsman",
        matches: 90,
        runs: 2800,
        season2025: {
          matches: 12,
          runs: 390,
          fifties: 3,
          hundreds: 1,
          pom: 2
        }
      },
    ]
  },
];

export default teamsData;
