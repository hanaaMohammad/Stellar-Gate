 
                        var canvas = document.getElementById("stars");
                        var pen = canvas.getContext("2d");

                        canvas.width = window.innerWidth;
                        canvas.height = window.innerHeight;

                        for (var i = 0; i < 200; i++) {

                            var x = Math.random() * canvas.width;
                            var y = Math.random() * canvas.height;

                            pen.beginPath();
                            pen.arc(x, y, 0.8, 0, 2 * Math.PI);
                            pen.fillStyle = "rgba(255,255,255,0.5)";
                            pen.fill();
                        }