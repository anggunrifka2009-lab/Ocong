var sceneMenu = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function(){
        Phaser.Scene.call(this, {"key": "sceneMenu"});
    },
    init: function(){},
    preload: function(){
        this.load.image('bg_start', 'assets/images/bg_start.png');
        this.load.image('btn_play', 'assets/images/btn_play.png');
        this.load.image('title_game', 'assets/images/title_game.png');
        this.load.image('panel_skor', 'assets/images/panel_skor.png');

        this.load.audio('snd_ambience', 'assets/audio/ambience.mp3');
        this.load.audio('snd_touch', 'assets/audio/touch.mp3');
        this.load.audio('snd_transisi_menu', 'assets/audio/transisi_menu.mp3');
    },

    create: function(){
        var canvasW = this.sys.game.canvas.width;
        var canvasH = this.sys.game.canvas.height;

        X_POSITION = {
            LEFT: 0,
            CENTER: canvasW / 2,
            RIGHT: canvasW,
        };

        Y_POSITION = {
            TOP: 0,
            CENTER: canvasH / 2,
            BOTTOM: canvasH,
        };

        if(typeof snd_ambience === 'undefined' || snd_ambience == null){
            window.snd_ambience = this.sound.add('snd_ambience');
            snd_ambience.loop = true;
            snd_ambience.setVolume(0.35);
            snd_ambience.play();
        }

        this.snd_touch = this.sound.add('snd_touch');
        var snd_transisi = this.sound.add('snd_transisi_menu');

        var bg = this.add.image(X_POSITION.CENTER, Y_POSITION.CENTER, "bg_start");
        bg.setDisplaySize(canvasW, canvasH);

        var btnPlay = this.add.image(X_POSITION.CENTER, Y_POSITION.CENTER + 50, "btn_play");
        btnPlay.setInteractive();
        btnPlay.setDepth(5); 

        this.titleGame = this.add.image(X_POSITION.CENTER, Y_POSITION.CENTER - 150, 'title_game');
        this.titleGame.setDepth(10);
        
        var diz = this;

        this.tweens.add({
            targets: diz.titleGame,
            ease: 'Bounce.easeOut',
            duration: 750,
            delay: 250,
            y: Y_POSITION.CENTER - 150,
            onComplete: function(){
                snd_transisi.play();
            }
        });

        this.input.on('gameobjectup', function(pointer, gameObject){
            if(gameObject == btnPlay){
                btnPlay.setTint(0xffffff);
                diz.snd_touch.play();
                diz.scene.start('scenePlay');
            }
        }, this);

        this.input.on('gameobjectover', function(pointer, gameObject){
            if(gameObject == btnPlay) {
                btnPlay.setTint(0xcccccc);
            }
        }, this);

        this.input.on('gameobjectout', function(pointer, gameObject){
            if(gameObject == btnPlay) {
                btnPlay.setTint(0xffffff);
            }
        }, this);

        let highScore = localStorage["highscore"] || 0;
        this.panel_highscore = this.add.image(X_POSITION.CENTER, 60, 'panel_skor');
        this.panel_highscore.setOrigin(0.5);
        this.panel_highscore.setDepth(10);
        this.panel_highscore.setAlpha(0.8);

        this.label_highscore = this.add.text(this.panel_highscore.x + 25, this.panel_highscore.y, highScore);
        this.label_highscore.setOrigin(0.5);
        this.label_highscore.setDepth(10);
        this.label_highscore.setFontSize(30);
        this.label_highscore.setTint(0xff732e);
    },
    update: function(){}
});