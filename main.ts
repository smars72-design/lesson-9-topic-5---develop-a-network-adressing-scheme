let DeviceID = "Node01"
let temperature = input.temperature()
basic.forever(function () {
    temperature = input.temperature()
    serial.writeLine("" + DeviceID + ": Temperature =" + temperature + "C")
    basic.pause(2000)
})
