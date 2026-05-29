        const currencyFormatter = new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        });

        function syncInputFromSlider() {
            const sliderVal = document.getElementById('hike-slider').value;
            document.getElementById('hike').value = sliderVal;
            document.getElementById('hike-val').innerText = sliderVal + '%';
            autoCalculateLive();
        }

        function syncSliderFromInput() {
            const inputVal = document.getElementById('hike').value;
            const slider = document.getElementById('hike-slider');
            if(inputVal >= 0 && inputVal <= 100) {
                slider.value = inputVal;
            }
            document.getElementById('hike-val').innerText = (inputVal || 0) + '%';
            autoCalculateLive();
        }

        function syncOutputs() {
            const salaryInput = document.getElementById('salary').value;
            const badge = document.getElementById('salary-badge');
            if(salaryInput > 0) {
                badge.innerText = currencyFormatter.format(salaryInput);
                badge.classList.remove('hidden');
            } else {
                badge.classList.add('hidden');
            }
            autoCalculateLive();
        }

        // Live updating utility function for seamless feeling
        function autoCalculateLive() {
            const salary = parseFloat(document.getElementById('salary').value);
            const resultZone = document.getElementById('result-zone');
            if (!isNaN(salary) && salary > 0) {
                calculateHike();
            } else {
                resultZone.classList.add('hidden');
                resultZone.classList.remove('opacity-100');
            }
        }

        function calculateHike() {
            const salary = parseFloat(document.getElementById('salary').value);
            const hike = parseFloat(document.getElementById('hike').value);
            
            if (isNaN(salary) || salary <= 0) {
                alert('Please enter a valid base salary amount.');
                return;
            }
            
            const checkedHike = isNaN(hike) ? 0 : hike;
            
            // Core Logic
            const raiseAmount = (salary * checkedHike) / 100;
            const finalizedSalary = salary + raiseAmount;

            // Update UI Elements
            document.getElementById('absolute-raise').innerText = currencyFormatter.format(raiseAmount);
            document.getElementById('new-salary').innerText = currencyFormatter.format(finalizedSalary);

            // Trigger Animation reveals
            const resultZone = document.getElementById('result-zone');
            resultZone.classList.remove('hidden');
            setTimeout(() => {
                resultZone.classList.add('opacity-100');
            }, 50);
        }