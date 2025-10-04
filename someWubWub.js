/**
@title dun  dun  dun  dun dundundundundundundundund
@by josh
  Inspired by: https://www.youtube.com/watch?v=E1K6Sv-oIb0
*/

setcpm(130/4)

const howPissed = slider(2000, 200, 2000)
const mayhem = "<<16>@3 <12 8>>"

$: s("hh").bank("RolandTR808").fast(mayhem).gain(".3:7 .4:1")
$: s("bd").bank("RolandTR707").beat("0 10", 16).duckorbit(2).duckatt(0.3).duckdepth(.3).penv(1)
$: s("sd").bank("RolandTR909").beat("4 12", 16).room(.1)


TALKING_CRAP: n("0").struct("x").fast(mayhem).scale("<f2 a2 d2 e2>:minor:pentatonic")
    .transpose("[0, -12]")
    .sound("[gm_cello, square]")
    .lpf(howPissed)
    .lpa(perlin.range(.7, .8))
    .room(.1)
    .delay(".3:<.5 <.5 <.33 .25>>>")
    .orbit(2)

const melo = [
  "{f3 c4 ~}%2",
  "{a3 e3 ~}%2",
  "{d3 a3 ~}%2",
  "{e3 ~}%3",
  "{e3 ~}%2"
]


MELO: note(pick("<0!8 1!8 2!8 <3 4>!8>", melo)).fast(8).sound("[gm_slap_bass_2, saw]")
    .transpose("[0]")
    .lpf(howPissed.add(2000))
    .hpf(500)
    .hpa(3)
    .decay(.15)
    .room(.5)
    //.penv("[0@3 <-1 2>]")
    .orbit(2)
    //.sometimesBy(.1, x => x.transpose("12"))
    









