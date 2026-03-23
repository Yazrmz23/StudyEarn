import * as anchor from "@coral-xyz/anchor";

const provider = anchor.AnchorProvider.env();
anchor.setProvider(provider);

const program = anchor.workspace.Studyearn;

export async function runApp() {
  const usuario = anchor.web3.Keypair.generate();

  console.log("Inicializando usuario...");

  await program.methods.inicializar().accounts({
    usuario: usuario.publicKey,
    user: provider.wallet.publicKey,
  }).signers([usuario]).rpc();

  console.log("Usuario creado");

  await program.methods.completarTarea().accounts({
    usuario: usuario.publicKey,
  }).rpc();

  console.log("Tarea completada 🚀");
}

runApp();
