const Barcode = ({ code = "2075--2075", belowText }: { code?: string; belowText?: string }) => {
  const bars = Array.from({ length: 40 }, (_, i) => ({
    height: Math.random() * 20 + 10,
    width: Math.random() > 0.7 ? 3 : 1,
  }));

  return (
    <div className="flex items-end gap-px">
      {bars.map((bar, i) => (
        <div
          key={i}
          className="bg-foreground"
          style={{
            height: `${bar.height}px`,
            width: `${bar.width}px`,
          }}
        />
      ))}
    </div>
  );
};

export default Barcode;
