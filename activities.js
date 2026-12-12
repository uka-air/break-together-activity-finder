// Activity data. Change one object at a time, then reload the browser.
// minutes = minimum time needed; minPeople/maxPeople = supported group sizes.
// place must be exactly "indoor" or "outdoor".
const ACTIVITIES = [
  {
    id: "chess",
    name: "Chess",
    minutes: 30,
    minPeople: 2,
    maxPeople: 2,
    place: "indoor",
    description: "A classic strategy game where players use different chess pieces to checkmate their opponent's king."
  },
  {
    id: "uno",
    name: "UNO",
    minutes: 20,
    minPeople: 2,
    maxPeople: 10,
    place: "indoor",
    description: "Match colours and numbers, use action cards, and try to be the first player to get rid of all your cards."
  },
  {
    id: "catan",
    name: "Catan",
    minutes: 60,
    minPeople: 3,
    maxPeople: 4,
    place: "indoor",
    description: "Collect resources, build roads and settlements, trade with other players, and compete for victory points."
  },
  {
    id: "monopoly",
    name: "Monopoly",
    minutes: 90,
    minPeople: 2,
    maxPeople: 6,
    place: "indoor",
    description: "Buy properties, collect rent, build houses and hotels, and manage your money to become the wealthiest player."
  },
  {
    id: "scrabble",
    name: "Scrabble",
    minutes: 45,
    minPeople: 2,
    maxPeople: 4,
    place: "indoor",
    description: "Create words using letter tiles and earn points by placing words on bonus squares."
  },
  {
    id: "jenga",
    name: "Jenga",
    minutes: 15,
    minPeople: 2,
    maxPeople: 8,
    place: "indoor",
    description: "Take turns removing wooden blocks from a tower and stacking them on top without making the tower fall."
  },
  {
    id: "connect4",
    name: "Connect 4",
    minutes: 10,
    minPeople: 2,
    maxPeople: 2,
    place: "indoor",
    description: "Drop coloured discs into a vertical grid and try to connect four of your own discs in a row."
  },
  {
    id: "cluedo",
    name: "Cluedo",
    minutes: 45,
    minPeople: 2,
    maxPeople: 6,
    place: "indoor",
    description: "Investigate a fictional murder mystery by collecting clues and figuring out the suspect, location, and weapon."
  },
  {
    id: "pictionary",
    name: "Pictionary",
    minutes: 30,
    minPeople: 4,
    maxPeople: 8,
    place: "indoor",
    description: "Draw words or phrases while teammates race to guess what you are drawing before time runs out."
  },
  {
    id: "codenames",
    name: "Codenames",
    minutes: 20,
    minPeople: 4,
    maxPeople: 8,
    place: "indoor",
    description: "Give one-word clues to help your team identify secret words while avoiding the opposing team's words and the assassin."
  },
  {
    id: "exploding-kittens",
    name: "Exploding Kittens",
    minutes: 20,
    minPeople: 2,
    maxPeople: 5,
    place: "indoor",
    description: "Draw cards, use special abilities, and avoid drawing an exploding kitten to stay in the game."
  },
  {
    id: "dobble",
    name: "Dobble",
    minutes: 10,
    minPeople: 2,
    maxPeople: 8,
    place: "indoor",
    description: "Race to spot the one matching symbol between two cards before anyone else."
  },
  {
    id: "ticket-to-ride",
    name: "Ticket to Ride",
    minutes: 45,
    minPeople: 2,
    maxPeople: 5,
    place: "indoor",
    description: "Collect coloured train cards and build railway routes between cities to complete destination tickets."
  },
  {
    id: "carcassonne",
    name: "Carcassonne",
    minutes: 40,
    minPeople: 2,
    maxPeople: 5,
    place: "indoor",
    description: "Build a medieval landscape using tiles featuring cities, roads, fields, and monasteries while competing for points."
  },
  {
    id: "battleship",
    name: "Battleship",
    minutes: 20,
    minPeople: 2,
    maxPeople: 2,
    place: "indoor",
    description: "Secretly position your ships on a grid and take turns guessing coordinates to sink your opponent's fleet."
  },
  {
    id: "risk",
    name: "Risk",
    minutes: 90,
    minPeople: 2,
    maxPeople: 6,
    place: "indoor",
    description: "Build armies, form alliances, and compete to control territories across a world map."
  },
  {
    id: "guess-who",
    name: "Guess Who?",
    minutes: 15,
    minPeople: 2,
    maxPeople: 2,
    place: "indoor",
    description: "Ask yes-or-no questions about your opponent's mystery character and eliminate possibilities until you identify them."
  },
  {
    id: "sequence",
    name: "Sequence",
    minutes: 30,
    minPeople: 2,
    maxPeople: 12,
    place: "indoor",
    description: "Play cards from your hand and place matching chips on the board to create connected rows of five."
  },
  {
    id: "sushi-go",
    name: "Sushi Go!",
    minutes: 20,
    minPeople: 2,
    maxPeople: 5,
    place: "indoor",
    description: "Pick sushi cards from your hand, pass the remaining cards around, and collect combinations for the highest score."
  },
  {
    id: "the-game-of-life",
    name: "The Game of Life",
    minutes: 45,
    minPeople: 2,
    maxPeople: 4,
    place: "indoor",
    description: "Travel through different life events, make choices about careers and family, and accumulate wealth along the way."
  },

  // =========================
  // OUTDOOR: SPORTS & ACTIVITIES
  // =========================
  {
    id: "football",
    name: "Football",
    minutes: 45,
    minPeople: 4,
    maxPeople: 22,
    place: "outdoor",
    description: "Split into two teams and play a friendly football match. Adjust team size and playing area to suit everyone."
  },
  {
    id: "basketball",
    name: "Basketball",
    minutes: 30,
    minPeople: 2,
    maxPeople: 10,
    place: "outdoor",
    description: "Play a casual basketball game, practise shooting hoops, or compete in a friendly shooting challenge."
  },
  {
    id: "badminton",
    name: "Badminton",
    minutes: 30,
    minPeople: 2,
    maxPeople: 4,
    place: "outdoor",
    description: "Use rackets and a shuttlecock to play singles or doubles. Take turns serving and trying to score points."
  },
  {
    id: "volleyball",
    name: "Volleyball",
    minutes: 40,
    minPeople: 4,
    maxPeople: 12,
    place: "outdoor",
    description: "Split into teams and try to keep the ball in play while sending it over a net. Use a softer ball for beginners."
  },
  {
    id: "table-tennis",
    name: "Table Tennis",
    minutes: 20,
    minPeople: 2,
    maxPeople: 4,
    place: "outdoor",
    description: "Play a friendly ping-pong match using paddles and a lightweight ball on an outdoor table."
  },
  {
    id: "frisbee",
    name: "Frisbee Throwing",
    minutes: 20,
    minPeople: 2,
    maxPeople: 10,
    place: "outdoor",
    description: "Take turns throwing and catching a frisbee. Challenge yourselves to make longer and more accurate passes."
  },
  {
    id: "cycling",
    name: "Group Cycling",
    minutes: 40,
    minPeople: 2,
    maxPeople: 10,
    place: "outdoor",
    description: "Go for a relaxed bicycle ride together on a safe cycling path. Choose a route that matches everyone's ability."
  },
  {
    id: "jogging",
    name: "Group Jogging",
    minutes: 20,
    minPeople: 1,
    maxPeople: 10,
    place: "outdoor",
    description: "Jog or walk together around a park or running track. Everyone can choose their own comfortable pace."
  },
  {
    id: "tag",
    name: "Tag",
    minutes: 15,
    minPeople: 3,
    maxPeople: 10,
    place: "outdoor",
    description: "One player is the tagger and tries to tag another player. The tagged player becomes the next tagger."
  },
  {
    id: "tug-of-war",
    name: "Tug of War",
    minutes: 15,
    minPeople: 4,
    maxPeople: 12,
    place: "outdoor",
    description: "Divide into two balanced teams and pull opposite ends of a rope to move the centre marker across a line."
  },
  {
    id: "dodgeball",
    name: "Dodgeball",
    minutes: 25,
    minPeople: 6,
    maxPeople: 12,
    place: "outdoor",
    description: "Play a friendly team game using soft foam balls. Aim below the shoulders and avoid aggressive throws."
  },
  {
    id: "relay-race",
    name: "Relay Race",
    minutes: 15,
    minPeople: 4,
    maxPeople: 12,
    place: "outdoor",
    description: "Create two or more teams and take turns completing a short running, walking, or object-passing relay."
  },
  {
    id: "tennis",
    name: "Tennis",
    minutes: 40,
    minPeople: 2,
    maxPeople: 4,
    place: "outdoor",
    description: "Play singles or doubles using rackets and a tennis ball. Beginners can start with short rallies and simple serves."
  },
  {
    id: "hula-hoop",
    name: "Hula Hoop Challenge",
    minutes: 15,
    minPeople: 1,
    maxPeople: 8,
    place: "outdoor",
    description: "See who can keep a hula hoop spinning the longest or try different hoop tricks and challenges."
  },
  {
    id: "jump-rope",
    name: "Jump Rope Challenge",
    minutes: 15,
    minPeople: 1,
    maxPeople: 8,
    place: "outdoor",
    description: "Practise skipping rope individually or take turns completing simple jumping challenges at a comfortable pace."
  },
  {
    id: "golf",
    name: "Mini Golf",
    minutes: 30,
    minPeople: 2,
    maxPeople: 6,
    place: "outdoor",
    description: "Play mini golf by taking turns hitting a golf ball into holes using the fewest strokes possible."
  },
  {
    id: "running-race",
    name: "Short Running Race",
    minutes: 15,
    minPeople: 2,
    maxPeople: 10,
    place: "outdoor",
    description: "Mark a short distance and organise friendly races. Participants can choose running, jogging, or walking."
  },
  {
    id: "pickleball",
    name: "Pickleball",
    minutes: 30,
    minPeople: 2,
    maxPeople: 4,
    place: "outdoor",
    description: "Play a racket sport combining elements of tennis, badminton, and table tennis using paddles and a perforated ball."
  },
  {
    id: "cricket",
    name: "Casual Cricket",
    minutes: 40,
    minPeople: 4,
    maxPeople: 12,
    place: "outdoor",
    description: "Play a simplified cricket match using a bat, ball, and makeshift wickets. Rotate batting and fielding positions."
  },
  {
    id: "obstacle-course",
    name: "Obstacle Course",
    minutes: 20,
    minPeople: 2,
    maxPeople: 10,
    place: "outdoor",
    description: "Create a simple course using cones, hoops, and markers. Walk, step over, or move around obstacles at a suitable pace."
  }
];
if (typeof module !== "undefined") module.exports = { ACTIVITIES };
