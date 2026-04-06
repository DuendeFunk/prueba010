document.addEventListener("DOMContentLoaded", () => {

    const tipBtn = document.getElementById("tip-btn");
    const aliasNode = document.getElementById("alias-text");
    const tapeDoor = document.querySelector(".tape-door");
    const copyAlias = "repartobuenaonda";

    // Mechanical Button pressing JS effects (to deal with touch/hover safely)
    const allBtns = document.querySelectorAll(".m-btn");
    allBtns.forEach(btn => {
        btn.addEventListener('mousedown', () => {
            btn.classList.add("pressed");
            if(navigator.vibrate) navigator.vibrate(20);
        });
        btn.addEventListener('mouseup', () => btn.classList.remove("pressed"));
        btn.addEventListener('mouseleave', () => btn.classList.remove("pressed"));
        btn.addEventListener('touchstart', () => {
            btn.classList.add("pressed");
            if(navigator.vibrate) navigator.vibrate(20);
        }, {passive:true});
        btn.addEventListener('touchend', () => btn.classList.remove("pressed"));
    });

    if (tipBtn && aliasNode) {
        tipBtn.addEventListener("click", () => {
            
            // "Eject" animation effect on the tape door!
            tapeDoor.classList.add("open");

            if (navigator.clipboard) {
                navigator.clipboard.writeText(copyAlias)
                    .then(() => showEjectFeedback())
                    .catch(() => fallbackCopy(copyAlias));
            } else {
                fallbackCopy(copyAlias);
            }
        });
    }

    function fallbackCopy(text) {
        const tempInput = document.createElement("input");
        tempInput.value = text;
        tempInput.style.position = "fixed";
        tempInput.style.top = "0";
        tempInput.style.left = "0";
        document.body.appendChild(tempInput);
        tempInput.focus();
        tempInput.select();

        try {
            document.execCommand("copy");
            showEjectFeedback();
        } catch (err) {
            console.error("Fallback fail.", err);
        }
        document.body.removeChild(tempInput);
    }

    function showEjectFeedback() {
        const originalText = aliasNode.innerText;
        
        // Wait a tiny bit so the door opens first
        setTimeout(() => {
            aliasNode.innerText = "[ DATOS EXTRAÍDOS ]";
            aliasNode.style.background = "#fff";
            aliasNode.style.color = "#000";
        }, 150);

        setTimeout(() => {
            aliasNode.innerText = originalText;
            aliasNode.style.background = "";
            aliasNode.style.color = "";
            // Close the door with a satisfying "click" delay
            tapeDoor.classList.remove("open");
            if(navigator.vibrate) navigator.vibrate([10, 30, 10]);
        }, 1500);
    }

});
