controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . 4 . . . . . 
        . . . . 2 . . . . 4 4 . . . . . 
        . . . . 2 4 . . 4 5 4 . . . . . 
        . . . . . 2 4 d 5 5 4 . . . . . 
        . . . . . 2 5 5 5 5 4 . . . . . 
        . . . . . . 2 5 5 5 5 4 . . . . 
        . . . . . . 2 5 4 2 4 4 . . . . 
        . . . . . . 4 4 . . 2 4 4 . . . 
        . . . . . 4 4 . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, space_ship, 0, -50)
    music.play(music.createSoundEffect(WaveShape.Noise, 1, 4505, 255, 255, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
})
info.onCountdownEnd(function () {
    game.setGameOverScoringType(game.ScoringType.HighScore)
    game.setGameOverEffect(true, effects.confetti)
    game.gameOver(true)
})
info.onLifeZero(function () {
    sprites.destroy(space_ship, effects.spray, 500)
    game.reset()
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(projectile, effects.starField, 100)
    sprites.destroy(myEnemy2, effects.coolRadial, 500)
    info.changeScoreBy(1)
    music.play(music.melodyPlayable(music.powerUp), music.PlaybackMode.InBackground)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    space_ship.startEffect(effects.blizzard, 1000)
    music.play(music.melodyPlayable(music.powerDown), music.PlaybackMode.UntilDone)
    info.changeLifeBy(-1)
})
let myEnemy2: Sprite = null
let projectile: Sprite = null
let space_ship: Sprite = null
info.setScore(0)
info.startCountdown(100)
game.showLongText("START THE SUPER COOL GAME", DialogLayout.Bottom)
info.setLife(5)
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
space_ship = sprites.create(img`
    . . . . . . . 8 . . . . . . . . 
    . . . . . . . 8 . . . . . . . . 
    . . . . . . . a . . . . . . . . 
    . . . . . . a a a . . . . . . . 
    . . . . . . 2 a 2 . . . . . . . 
    . . . c . . 2 2 2 . . c . . . . 
    . . . c . . 2 3 2 . . c . . . . 
    . . . 2 . 2 2 3 2 2 . 2 . . . . 
    c . . 2 6 2 2 4 2 2 6 2 . . c . 
    c . . 6 3 2 4 4 4 2 3 6 . . c . 
    2 . . 2 3 a 4 9 4 a 3 2 . . 2 . 
    2 . 2 2 2 2 2 a 2 2 2 2 2 . 2 . 
    2 2 2 2 2 b 2 2 2 b 2 2 2 2 2 . 
    2 2 2 . 9 b 2 2 2 b 9 . 2 2 2 . 
    2 2 . . 9 9 . 2 . 9 9 . . 2 2 . 
    2 . . . . . . 2 . . . . . . 2 . 
    `, SpriteKind.Player)
space_ship.setStayInScreen(true)
controller.player1.moveSprite(space_ship)
let enemylist: Sprite[] = []
let bullet_list: number[] = []
space_ship.setPosition(78, 87)
game.onUpdateInterval(5000, function () {
    myEnemy2 = sprites.create(img`
        4 . . . . . . 4 . . . . . . 4 . 
        4 . . . . . . 4 . . . . . . 4 . 
        4 4 . . 6 6 4 4 4 6 6 . . 4 4 . 
        4 4 4 4 4 4 4 c 4 4 4 4 4 4 4 . 
        4 . 4 4 4 4 c c c 4 4 4 4 . 4 . 
        4 . . 4 4 a c 7 c a 4 4 . . 4 . 
        c . . . 4 4 a c a 4 4 . . . c . 
        c . . 4 c 4 4 a 4 4 c 4 . . c . 
        b b . 4 . 4 4 a 4 4 . 4 . b b . 
        . . . c . . 4 4 4 . . c . . . . 
        . . . c . . 4 4 4 . . c . . . . 
        . . . b b . 4 a 4 . b b . . . . 
        . . . . . . a a a . . . . . . . 
        . . . . . . . a . . . . . . . . 
        . . . . . . d d d . . . . . . . 
        . . . . . . . 8 . . . . . . . . 
        `, SpriteKind.Enemy)
    myEnemy2.setPosition(randint(10, 120), 0)
    myEnemy2.setVelocity(randint(-2, 2), 50)
    enemylist.push(myEnemy2)
})
