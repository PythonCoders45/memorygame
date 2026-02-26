def arrowmemory():
    global arrowint, arrowint2, arrowint3, arrowint4
    arrowint = randint(1, 4)
    arrowint2 = randint(1, 4)
    arrowint3 = randint(1, 4)
    arrowint4 = randint(1, 4)
    if arrowint == 1:
        basic.show_leds("""
            . . # . .
            . # # # .
            # . # . #
            . . # . .
            . . # . .
            """)
    if arrowint == 2:
        basic.show_leds("""
            . . # . .
            . . # . .
            # . # . #
            . # # # .
            . . # . .
            """)
    if arrowint == 3:
        basic.show_leds("""
            . . # . .
            . # . . .
            # # # # #
            . # . . .
            . . # . .
            """)
    if arrowint == 4:
        basic.show_leds("""
            . . # . .
            . . . # .
            # # # # #
            . . . # .
            . . # . .
            """)
    if arrowint2 == 1:
        basic.show_leds("""
            . . # . .
            . # # # .
            # . # . #
            . . # . .
            . . # . .
            """)
    if arrowint2 == 2:
        basic.show_leds("""
            . . # . .
            . . # . .
            # . # . #
            . # # # .
            . . # . .
            """)
    if arrowint2 == 3:
        basic.show_leds("""
            . . # . .
            . # . . .
            # # # # #
            . # . . .
            . . # . .
            """)
    if arrowint2 == 4:
        basic.show_leds("""
            . . # . .
            . . . # .
            # # # # #
            . . . # .
            . . # . .
            """)
    if arrowint3 == 1:
        basic.show_leds("""
            . . # . .
            . # # # .
            # . # . #
            . . # . .
            . . # . .
            """)
    if arrowint3 == 2:
        basic.show_leds("""
            . . # . .
            . . # . .
            # . # . #
            . # # # .
            . . # . .
            """)
    if arrowint3 == 3:
        basic.show_leds("""
            . . # . .
            . # . . .
            # # # # #
            . # . . .
            . . # . .
            """)
    if arrowint3 == 4:
        basic.show_leds("""
            . . # . .
            . . . # .
            # # # # #
            . . . # .
            . . # . .
            """)
    if arrowint4 == 1:
        basic.show_leds("""
            . . # . .
            . # # # .
            # . # . #
            . . # . .
            . . # . .
            """)
        basic.show_leds("""
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            """)
    if arrowint4 == 2:
        basic.show_leds("""
            . . # . .
            . . # . .
            # . # . #
            . # # # .
            . . # . .
            """)
        basic.show_leds("""
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            """)
    if arrowint4 == 3:
        basic.show_leds("""
            . . # . .
            . # . . .
            # # # # #
            . # . . .
            . . # . .
            """)
        basic.show_leds("""
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            """)
    if arrowint4 == 4:
        basic.show_leds("""
            . . # . .
            . . . # .
            # # # # #
            . . . # .
            . . # . .
            """)
        basic.show_leds("""
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            """)
def colormemory():
    global arrowint, arrowint2, arrowint3, arrowint4
    arrowint = randint(1, 4)
    arrowint2 = randint(1, 4)
    arrowint3 = randint(1, 4)
    arrowint4 = randint(1, 4)
    if arrowint == 1:
        strip.show_color(neopixel.colors(NeoPixelColors.RED))
    if arrowint == 2:
        strip.show_color(neopixel.colors(NeoPixelColors.ORANGE))
    if arrowint == 3:
        strip.show_color(neopixel.colors(NeoPixelColors.YELLOW))
    if arrowint == 4:
        strip.show_color(neopixel.colors(NeoPixelColors.GREEN))
    if arrowint2 == 1:
        strip.show_color(neopixel.colors(NeoPixelColors.RED))
    if arrowint2 == 2:
        strip.show_color(neopixel.colors(NeoPixelColors.ORANGE))
    if arrowint2 == 3:
        strip.show_color(neopixel.colors(NeoPixelColors.YELLOW))
    if arrowint2 == 4:
        strip.show_color(neopixel.colors(NeoPixelColors.GREEN))
    if arrowint3 == 1:
        strip.show_color(neopixel.colors(NeoPixelColors.RED))
    if arrowint3 == 2:
        strip.show_color(neopixel.colors(NeoPixelColors.ORANGE))
    if arrowint3 == 3:
        strip.show_color(neopixel.colors(NeoPixelColors.YELLOW))
    if arrowint3 == 4:
        strip.show_color(neopixel.colors(NeoPixelColors.GREEN))
    if arrowint4 == 1:
        strip.show_color(neopixel.colors(NeoPixelColors.RED))
    if arrowint4 == 2:
        strip.show_color(neopixel.colors(NeoPixelColors.ORANGE))
    if arrowint4 == 3:
        strip.show_color(neopixel.colors(NeoPixelColors.YELLOW))
    if arrowint4 == 4:
        strip.show_color(neopixel.colors(NeoPixelColors.GREEN))
def soundmemory():
    global arrowint, arrowint2, arrowint3, arrowint4
    arrowint = randint(1, 4)
    arrowint2 = randint(1, 4)
    arrowint3 = randint(1, 4)
    arrowint4 = randint(1, 4)
    if arrowint == 1:
        music.play(music.string_playable("C5 - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint == 2:
        music.play(music.string_playable("B - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint == 3:
        music.play(music.string_playable("A - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint == 4:
        music.play(music.string_playable("G - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint2 == 1:
        music.play(music.string_playable("C5 - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint2 == 2:
        music.play(music.string_playable("B - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint2 == 3:
        music.play(music.string_playable("A - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint2 == 4:
        music.play(music.string_playable("G - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint3 == 1:
        music.play(music.string_playable("C5 - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint3 == 2:
        music.play(music.string_playable("B - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint3 == 3:
        music.play(music.string_playable("A - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint3 == 4:
        music.play(music.string_playable("G - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint4 == 1:
        music.play(music.string_playable("C5 - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint4 == 2:
        music.play(music.string_playable("B - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint4 == 3:
        music.play(music.string_playable("A - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
    if arrowint4 == 4:
        music.play(music.string_playable("G - - - - - - - ", 210),
            music.PlaybackMode.UNTIL_DONE)
strip: neopixel.Strip = None
arrowint4 = 0
arrowint3 = 0
arrowint2 = 0
arrowint = 0
starterint = randint(1, 3)
if starterint == 1:
    basic.show_string("Color Memory!")
    colormemory()
if starterint == 2:
    basic.show_string("Sound Memory")
    soundmemory()
if starterint == 3:
    basic.show_string("Arrow Memory")
    arrowmemory()

def on_forever():
    global strip
    strip = neopixel.create(DigitalPin.P0, 24, NeoPixelMode.RGB)
basic.forever(on_forever)
