document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                menuIcon.classList.add('hidden');
                closeIcon.classList.remove('hidden');
            } else {
                mobileMenu.classList.add('hidden');
                menuIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
            }
        });
    }

    // Verification Widget Logic
    const verifyTabs = document.querySelectorAll('.verify-tab');
    const verifyInputs = document.querySelectorAll('.verify-input-group');
    const verifyBtn = document.getElementById('verify-btn');
    const verifyResult = document.getElementById('verify-result');
    
    if (verifyTabs.length > 0) {
        verifyTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Reset UI
                verifyTabs.forEach(t => t.classList.remove('bg-white', 'text-blue-600', 'border-b-2', 'border-blue-600'));
                verifyTabs.forEach(t => t.classList.add('bg-slate-50', 'text-slate-500'));
                
                // Activate Clicked
                tab.classList.remove('bg-slate-50', 'text-slate-500');
                tab.classList.add('bg-white', 'text-blue-600', 'border-b-2', 'border-blue-600');
                
                // Show Input
                const targetId = tab.dataset.target;
                verifyInputs.forEach(input => {
                    if(input.id === targetId) input.classList.remove('hidden');
                    else input.classList.add('hidden');
                });
                
                // Hide Result
                if(verifyResult) verifyResult.classList.add('hidden');
            });
        });
    }

    if (verifyBtn) {
        verifyBtn.addEventListener('click', () => {
            const btnText = verifyBtn.querySelector('span');
            const spinner = verifyBtn.querySelector('.spinner');
            
            // Loading State
            verifyBtn.disabled = true;
            if(btnText) btnText.textContent = "Analyzing...";
            if(spinner) spinner.classList.remove('hidden');
            
            setTimeout(() => {
                // Reset Button
                verifyBtn.disabled = false;
                if(btnText) btnText.textContent = "Verify Now";
                if(spinner) spinner.classList.add('hidden');
                
                // Show Mock Result
                if(verifyResult) {
                    verifyResult.classList.remove('hidden');
                    // Randomly show safe or fake for demo
                    const isSafe = Math.random() > 0.5;
                    const resultTitle = verifyResult.querySelector('h4');
                    const resultDesc = verifyResult.querySelector('p');
                    const resultIconSafe = document.getElementById('icon-safe');
                    const resultIconFake = document.getElementById('icon-fake');
                    
                    verifyResult.className = `mt-6 p-4 rounded-lg border flex items-start gap-4 ${isSafe ? 'bg-green-50 border-green-200 text-green-900' : 'bg-red-50 border-red-200 text-red-900'}`;
                    
                    if(isSafe) {
                        resultTitle.textContent = "Result: Likely Genuine";
                        resultDesc.textContent = "This link appears to belong to an official government domain (.gov.in).";
                        if(resultIconSafe) resultIconSafe.classList.remove('hidden');
                        if(resultIconFake) resultIconFake.classList.add('hidden');
                    } else {
                        resultTitle.textContent = "Result: High Risk Detected";
                        resultDesc.textContent = "This message contains patterns common in phishing scams (urgency, unofficial domains).";
                        if(resultIconSafe) resultIconSafe.classList.add('hidden');
                        if(resultIconFake) resultIconFake.classList.remove('hidden');
                    }
                }
            }, 2000);
        });
    }
});
