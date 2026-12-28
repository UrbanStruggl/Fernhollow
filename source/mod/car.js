/* ============ 5s. NUMBER NINE: a sleeping car with your name on the door ============ */
CARS.own={name:'Number Nine, your own carriage',desc:'An old sleeping car from the back of the shed. A bed, a stove, a card table, a shipping crate, and wheels.',perk:'Step aboard at any station. Sleep in it and you wake up wherever the train is, instead of at home.',g:9000,need:{hardwood:30,cloth:3,gear:5}};
const carAt=()=>S.car?.at||'station';
function setCarOut(){const[,x,y]=STOPS[carAt()];ROOMS.car.out=[carAt(),x,y]}
function carIn(){close();S.car={at:STOPS[S.map]?S.map:carAt()};setCarOut();sfx('door');go('car',9.5,6.4,'up');toast(`Number Nine, at ${STOPS[S.car.at][0]}`)}
const carBed=()=>open(`<h2>Your bunk</h2><p>Clean sheets, a round window, and the wheels ticking as they cool. Sleep here and you will wake up at ${STOPS[carAt()][0]}.</p><div class="btns"><button data-a="carsleep">Sleep until morning</button><button data-a="carrest">Rest a while</button><button data-a="close">Not yet</button></div>`);
function carSleep(){close();S.wake=1;sleep(false)}
const carBoard=()=>open(`<h2>The window seat</h2><p>Pull the cord and the driver will take the whole train on, with you in it.</p><div class="ask">${openStops().filter(m=>m!=carAt()).map(m=>`<button data-a="cargo" data-i="${m}">${STOPS[m][0]}</button>`).join('')}<button data-a="close">Stay at ${STOPS[carAt()][0]}</button></div>`);
function carGo(m){depart(m);if(trip){trip.from=carAt();trip.own=1}}
