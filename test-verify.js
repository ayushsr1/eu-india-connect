const API_URL = "http://localhost:1337/api/ebsi/verify-credential";

// --------------------------------------------------
// PUT YOUR REAL VALUES HERE
// --------------------------------------------------

const VC_JWT = "eyJ0eXAiOiJKV1QiLCJhbGciOiJFUzI1NksiLCJraWQiOiJkaWQ6ZWJzaTp6eGFZYVV0Yjhwdm9BdFlOV2JLY3ZlZyNDSHhZek9xdDM4U3g2WUJmUFloaUVkZ2N3eldrOXR5N2swTEJhNmg3MG5jIn0.eyJpYXQiOjE3MDU1NjU1ODksImV4cCI6MTk1Mzc2MzIwMCwianRpIjoidXJuOnV1aWQ6NzQxOWMxMDktMjg1YS00MjRkLWJiNjktMGJhYmFjNmJkNDQ0Iiwic3ViIjoiZGlkOmtleTp6QmhCTG1ZbXlpaHRvbVJkSkpORUt6YlBqNTFvNGEzR1lGZVpvUkhTQUJLVXdxZGppUVBZMmVlNHZjeHY3c3dFdGhhQXdzYVVUbW02cVdaa0drekJRZEZQQmtUcVhwdTVQZWNrdGF5Y1U0cWE4QjdjVWkyeVZoRjF2ejJQOWQ5N1pQdkFrcUc1YTdwVlZWVTZQVFNUZlAyNDRCdEhOa1BVVjk3aXFGR2REUlR5dUxpemV1VXhRdGsiLCJpc3MiOiJkaWQ6ZWJzaTp6eGFZYVV0Yjhwdm9BdFlOV2JLY3ZlZyIsIm5iZiI6MTcwNTU2NTU4OSwidmMiOnsiQGNvbnRleHQiOlsiaHR0cHM6Ly93d3cudzMub3JnLzIwMTgvY3JlZGVudGlhbHMvdjEiXSwiaWQiOiJ1cm46dXVpZDo3NDE5YzEwOS0yODVhLTQyNGQtYmI2OS0wYmFiYWM2YmQ0NDQiLCJ0eXBlIjpbIlZlcmlmaWFibGVDcmVkZW50aWFsIiwiVmVyaWZpYWJsZUF0dGVzdGF0aW9uIl0sImlzc3VlciI6ImRpZDplYnNpOnp4YVlhVXRiOHB2b0F0WU5XYktjdmVnIiwiaXNzdWFuY2VEYXRlIjoiMjAyNC0wMS0xOFQwODoxMzowOVoiLCJpc3N1ZWQiOiIyMDI0LTAxLTE4VDA4OjEzOjA5WiIsInZhbGlkRnJvbSI6IjIwMjQtMDEtMThUMDg6MTM6MDlaIiwiY3JlZGVudGlhbFN1YmplY3QiOnsiaWQiOiJkaWQ6a2V5OnpCaEJMbVlteWlodG9tUmRKSk5FS3piUGo1MW80YTNHWUZlWm9SSFNBQktVd3FkamlRUFkyZWU0dmN4djdzd0V0aGFBd3NhVVRtbTZxV1prR2t6QlFkRlBCa1RxWHB1NVBlY2t0YXljVTRxYThCN2NVaTJ5VmhGMXZ6MlA5ZDk3WlB2QWtxRzVhN3BWVlZVNlBUU1RmUDI0NEJ0SE5rUFVWOTdpcUZHZERSVHl1TGl6ZXVVeFF0ayIsImZhbWlseU5hbWUiOiJEdWJvaXMiLCJmaXJzdE5hbWUiOiJTb3BoaWUiLCJkYXRlT2ZCaXJ0aCI6IjE5ODUtMDUtMjAiLCJwZXJzb25hbElkZW50aWZpZXIiOiI5ODc2NTQzMjEiLCJwbGFjZU9mQmlydGgiOnsiYWRkcmVzc0NvdW50cnkiOiJCRSIsImFkZHJlc3NSZWdpb24iOiJCUlUiLCJhZGRyZXNzTG9jYWxpdHkiOiJCcnVzc2VscyJ9LCJjdXJyZW50QWRkcmVzcyI6eyJhZGRyZXNzQ291bnRyeSI6IkJFIiwiYWRkcmVzc1JlZ2lvbiI6IlZCUiIsImFkZHJlc3NMb2NhbGl0eSI6IkxldXZlbiIsInBvc3RhbENvZGUiOiIzMDAwIiwic3RyZWV0QWRkcmVzcyI6IjQ1NiBFbG0gQXZlIiwiZnVsbEFkZHJlc3MiOiI0NTYgRWxtIEF2ZSwgTGV1dmVuLCBWQlIgMzAwMCwgQmVsZ2l1bSJ9LCJnZW5kZXIiOiJmZW1hbGUiLCJuYXRpb25hbGl0eSI6WyJCRSJdLCJhZ2VPdmVyMTgiOnRydWV9LCJjcmVkZW50aWFsU2NoZW1hIjp7ImlkIjoiaHR0cHM6Ly9hcGktcGlsb3QuZWJzaS5ldS90cnVzdGVkLXNjaGVtYXMtcmVnaXN0cnkvdjMvc2NoZW1hcy96RHBXR1VCZW5tcVh6dXJza3J5OU5zazZ2cTJSOHRoaDlWU2VvUnFndW95TUQiLCJ0eXBlIjoiRnVsbEpzb25TY2hlbWFWYWxpZGF0b3IyMDIxIn0sImV4cGlyYXRpb25EYXRlIjoiMjAzMS0xMS0zMFQwMDowMDowMFoiLCJ0ZXJtc09mVXNlIjp7ImlkIjoiaHR0cHM6Ly9hcGktcGlsb3QuZWJzaS5ldS90cnVzdGVkLWlzc3VlcnMtcmVnaXN0cnkvdjUvaXNzdWVycy9kaWQ6ZWJzaTp6eGFZYVV0Yjhwdm9BdFlOV2JLY3ZlZy9hdHRyaWJ1dGVzL2I0MGZkOWI0MDQ0MThhNDRkMmQ5OTExMzc3YTAzMTMwZGRlNDUwZWI1NDZjNzU1YjViODBhY2Q3ODI5MDJlNmQiLCJ0eXBlIjoiSXNzdWFuY2VDZXJ0aWZpY2F0ZSJ9fX0.VvcNuWj5WpoSwnDaguN-vpzTkBpPUz4KIB-AvrxS6gJ91g7N4zaJwJt3o-G05dz6IWnKQcs4-FIx7LSKtegt2w";

const VP_JWT = "eyJhbGciOiJFUzI1NiIsImtpZCI6ImRpZDprZXk6ejJkbXpEODFjZ1B4OFZraTdKYnV1TW1GWXJXUGdZb3l0eWtVWjNleXFodDFqOUtic0VZdmRyanhNalE0dHBuamU5QkRCVHp1TkRQM2tubjZxTFpFcnpkNGJKNWdvMkNDaG9QamQ1R0FIM3pwRkpQNWZ1d1NrNjZVNVBxNkVoRjRuS25IekRuem5FUDhmWDk5blpHZ3diQWgxbzdHajFYNTJUZGhmN1U0S1RrNjZ4c0E1ciN6MmRtekQ4MWNnUHg4VmtpN0pidXVNbUZZcldQZ1lveXR5a1VaM2V5cWh0MWo5S2JzRVl2ZHJqeE1qUTR0cG5qZTlCREJUenVORFAza25uNnFMWkVyemQ0Yko1Z28yQ0Nob1BqZDVHQUgzenBGSlA1ZnV3U2s2NlU1UHE2RWhGNG5Lbkh6RG56bkVQOGZYOTluWkdnd2JBaDFvN0dqMVg1MlRkaGY3VTRLVGs2NnhzQTVyIiwidHlwIjoiSldUIn0";

const MEMBER_DID = "did:ebsi:zxaYaUtb8pvoAtYNWbKcveg";

// --------------------------------------------------
// Test VC verification
// --------------------------------------------------

async function testVC() {
  console.log("\n==============================");
  console.log("Testing VC verification");
  console.log("==============================\n");

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      type: "vc",
      vcJwt: VC_JWT,
    }),
  });

  const result = await response.json();

  console.log("HTTP status:", response.status);
  console.log("Response:");
  console.dir(result, { depth: null });
}

// --------------------------------------------------
// Test VP verification
// --------------------------------------------------

async function testVP() {
  console.log("\n==============================");
  console.log("Testing VP verification");
  console.log("==============================\n");

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      type: "vp",
      vpJwt: VP_JWT,
      memberDid: MEMBER_DID,
    }),
  });

  const result = await response.json();

  console.log("HTTP status:", response.status);
  console.log("Response:");
  console.dir(result, { depth: null });
}

// --------------------------------------------------
// Run tests
// --------------------------------------------------

async function main() {
  try {
    // Uncomment whichever test you want to run.

    // await testVC();

    await testVP();

  } catch (error) {
    console.error("\nTest failed:");
    console.error(error);
  }
}

main();

