// Editar quantidade: o botão EDITAR abre o mini-formulário do item; CANCELAR fecha e desfaz a digitação.
document.querySelectorAll(".estoque-item").forEach((item) => {
    const botaoEditar = item.querySelector(".estoque-editar");
    const form = item.querySelector(".estoque-edicao");
    if (!botaoEditar || !form) return;
    const qtd = form.querySelector(".edicao-qtd");
    const original = qtd.value;

    botaoEditar.addEventListener("click", () => {
        form.hidden = !form.hidden;
        if (!form.hidden) { qtd.focus(); qtd.select(); }
    });
    form.querySelector(".edicao-cancelar").addEventListener("click", () => {
        qtd.value = original;
        form.hidden = true;
    });

    // Botões − e + (mínimo 0, máximo 100000, igual ao servidor).
    form.querySelectorAll(".step-btn").forEach((b) => b.addEventListener("click", () => {
        qtd.value = Math.min(100000, Math.max(0, (+qtd.value || 0) + +b.dataset.passo));
    }));
    qtd.addEventListener("change", () => {
        qtd.value = Math.min(100000, Math.max(0, Math.trunc(+qtd.value) || 0));
    });
});
