export const exportJSON = (data) => {
  const jsonData = JSON.stringify(data, null, 2);

  const blob = new Blob([jsonData], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "transactions.json";
  a.click();

  URL.revokeObjectURL(url);
};
export const exportCSV = (data) => {
  const headers = ["id", "amount", "category", "date", "type"];

  const rows = data.map(trans =>
    [trans.id, trans.amount, trans.category, trans.date, trans.type].join(",")
  );

  const csvContent = [headers.join(","), ...rows].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "transactions.csv";
  a.click();
};