
        function foldLetter() {
            const container = document.querySelector('.container');
            const envelopeFront = document.querySelector('.envelope-front');
            
            if (container.style.transform === 'scale(0.5) translateY(-200px)') {
                container.style.transform = 'scale(1) translateY(0)';
                container.style.opacity = '1';
                envelopeFront.innerHTML = '<i class="fas fa-envelope-open"></i> Нажми, чтобы сложить письмо';
            } else {
                container.style.transform = 'scale(0.5) translateY(-200px)';
                container.style.opacity = '0.7';
                envelopeFront.innerHTML = '<i class="fas fa-envelope"></i> Нажми, чтобы развернуть письмо';
            }
        }
        
        function printLetter() {
            const originalContent = document.getElementById('letterContent').innerHTML;
            
            const printWindow = window.open('', '_blank');
            printWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Письмо Деду Морозу</title>
                    <style>
                        body {
                            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                            color: #333;
                            padding: 40px;
                            max-width: 800px;
                            margin: 0 auto;
                        }
                        .print-header {
                            text-align: center;
                            background: #d32f2f;
                            color: white;
                            padding: 20px;
                            border-radius: 10px;
                            margin-bottom: 30px;
                        }
                        .field {
                            margin-bottom: 25px;
                        }
                        .field-label {
                            font-weight: bold;
                            color: #d32f2f;
                            margin-bottom: 8px;
                            border-left: 3px solid #ffcd00;
                            padding-left: 10px;
                        }
                        .field-content {
                            padding: 10px;
                            border: 1px solid #ddd;
                            border-radius: 5px;
                            min-height: 30px;
                        }
                        .signature {
                            margin-top: 50px;
                            text-align: right;
                            font-style: italic;
                        }
                        @media print {
                            body { padding: 20px; }
                            .print-header { break-inside: avoid; }
                        }
                    </style>
                </head>
                <body>
                    <div class="print-header">
                        <h1>✉ Письмо Деду Морозу ✉</h1>
                        <p>Новогоднее пожелание</p>
                    </div>
                    ${originalContent.replace(/contenteditable="true"/g, '')}
                    <div class="signature">
                        <p>С наилучшими новогодними пожеланиями!</p>
                    </div>
                    <script>
                        window.onload = function() {
                            window.print();
                            setTimeout(function() {
                                window.close();
                            }, 500);
                        };
                    <\/script>
                </body>
                </html>
            `);
            printWindow.document.close();
        }
        
        window.onload = function() {
            alert("Добро пожаловать! ✨\n\nТы можешь редактировать все текстовые поля прямо в письме. Просто кликни на текст и начни печатать.\n\nКогда закончишь, нажми кнопку 'Распечатать письмо' или сложи его в конверт!");
        }
        
        document.addEventListener('input', function() {
            const fields = document.querySelectorAll('.field-content');
            const fieldData = {};
            
            fields.forEach((field, index) => {
                fieldData[`field_${index}`] = field.innerHTML;
            });
            
            localStorage.setItem('letterToSanta', JSON.stringify(fieldData));
        });
        
        window.addEventListener('load', function() {
            const savedData = localStorage.getItem('letterToSanta');
            if (savedData) {
                const fieldData = JSON.parse(savedData);
                const fields = document.querySelectorAll('.field-content');
                
                fields.forEach((field, index) => {
                    if (fieldData[`field_${index}`]) {
                        field.innerHTML = fieldData[`field_${index}`];
                    }
                });
                
                console.log("Сохраненное письмо восстановлено!");
            }
        });