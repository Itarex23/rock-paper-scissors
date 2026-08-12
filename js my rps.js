
       const score = JSON.parse(localStorage.getItem('myscore')) || { win: 0, lose: 0, tie: 0 };

        domScores();
        function gameResult(gameMove){
            let result = '';
            if(gameMove === 'rock'){
                if (compMove === 'rock'){
                    result = 'tie'
                }
                else if (compMove === 'paper'){
                    result = 'you lose'
                }
                else if (compMove === 'scissors'){
                    result = 'you win'
                }
            }

            else if (gameMove === 'paper'){
                if (compMove === 'rock'){
                    result = 'you win'
                }
                else if (compMove === 'paper'){
                    result = 'tie'
                }
                else if (compMove === 'scissors'){
                    result = 'you lose'
                }
            }

            else if(gameMove === 'scissors'){
                if (compMove === 'rock'){
                    result = 'you lose'
                }
                else if (compMove === 'paper'){
                    result = 'you win'
                }
                else if (compMove === 'scissors'){
                    result = 'tie'
                }
            }
            
            if (result === 'you win'){
                score.win += 1
            }
            else if(result === 'you lose'){
                score.lose += 1
            }
            else if (result === 'tie'){
                score.tie += 1
            }

            domScores();

            localStorage.setItem('myscore', JSON.stringify(score))

            document.querySelector('.dom-result').innerHTML = `${result}`

            document.querySelector('.dom-moves').innerHTML = `you picked <img src="img/${gameMove}-emoji.png" class = "move-image"> - computer picked <img src="img/${compMove}-emoji.png" class = "move-image">`


        }

        function domScores(){
            document.querySelector('.dom-scores').innerHTML = `wins: ${score.win}, loses: ${score.lose}, tie: ${score.tie}`
        }

        let compMove = '';
        function computerMove(){
            const randomNumber = Math.random();
            
            if(randomNumber >= 0 && randomNumber < 1/3){
                compMove = 'rock'
            }

            else if (randomNumber >= 1/3 && randomNumber < 2/3){
                compMove = 'paper'
            }
            else if (randomNumber >= 2/3 && randomNumber <= 1){
                compMove = 'scissors'
            }
        }
