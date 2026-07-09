input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P1, 実際の角度(0))
    basic.pause(3000)
    pins.servoWritePin(AnalogPin.P1, 実際の角度(135))
})
function 実際の角度 (角度: number) {
    return 角度 * 2 / 135
}
pins.servoWritePin(AnalogPin.P1, 実際の角度(135))
