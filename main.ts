for (let index = 0; index < 4; index++) {
    basic.showIcon(IconNames.Heart)
    basic.showLeds(`
        . # . # .
        # . # . #
        # . . . #
        . # # # .
        . . # . .
        `)
}
basic.forever(function () {
    while (input.buttonIsPressed(Button.A)) {
        basic.showArrow(ArrowNames.North)
        basic.showArrow(ArrowNames.East)
        basic.showArrow(ArrowNames.West)
        basic.showArrow(ArrowNames.South)
    }
})
basic.forever(function () {
    while (input.buttonIsPressed(Button.B)) {
        basic.showArrow(ArrowNames.South)
        basic.showArrow(ArrowNames.West)
        basic.showArrow(ArrowNames.East)
        basic.showArrow(ArrowNames.North)
    }
})
