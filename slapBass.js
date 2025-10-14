/**
@title hi
@by josh
*/

setcpm(140/4)


$: s("hh").bank("RolandTR808").fast(8)
$: s("bd").bank("RolandTR707").beat("0 8", 16).duckorbit(2).duckatt(0.3).duckdepth(.3).penv(1)
$: s("sd").bank("RolandTR909").beat("4 12", 16).room(.1)

const nuts = `<
  [0 1 2 3 4 5]
  [0 1 2 3 4 5]
  [0 1 2 3 4 5]
  [0 1 2 6 1 5]
>`


//const noise = "gm_electric_guitar_clean"
//const noise = "gm_electric_bass_finger"
const noise = "gm_electric_bass_pick"


$: n(nuts).struct("{X*2 ~ ~ [~ x]}%4").scale("<f1 a1 d1 e1>:minor:pentatonic").sound(noise)
  .lpf(1500)
  .lpe(.1)
  .dist(2)
  .orbit(2)

$: n(0).struct("x").scale("<f3 a3 d3 e3>:minor:pentatonic").sound("[gm_fx_atmosphere, gm_string_ensemble_1]")
  .lpf(500)
  .lpa(.3)
  .lpd(1)
  .orbit(2)
  .room(1.5)


$: n(irand("<1!7 <3>>".fast(2))).struct("~ x ~ x").scale("<f3 a3 d3 e3>:minor:pentatonic").fast(2).sound("saw").gain(.15)
    .room(1)
    .delay(".5:.66")
    .lpf(4000)
    .lps(.1)
    .lpd(.1)
    .dist(1.5)
    .orbit(2)

