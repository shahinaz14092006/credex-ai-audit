"use client";

import { useEffect, useState } from "react";

import { aiTools } from "@/lib/tools";
import { calculateSavings } from "@/lib/audit";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type ToolSelection = {
  tool: string;
  plan: string;
  spend: string;
  seats: string;
};

export default function Home() {
  const [teamSize, setTeamSize] = useState("");

  const [selectedTools, setSelectedTools] = useState<
    ToolSelection[]
  >([
    {
      tool: "",
      plan: "",
      spend: "",
      seats: "",
    },
  ]);

  useEffect(() => {
    const savedTeamSize =
      localStorage.getItem("teamSize");

    const savedTools =
      localStorage.getItem("selectedTools");

    if (savedTeamSize) {
      setTeamSize(savedTeamSize);
    }

    if (savedTools) {
      setSelectedTools(JSON.parse(savedTools));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("teamSize", teamSize);

    localStorage.setItem(
      "selectedTools",
      JSON.stringify(selectedTools)
    );
  }, [teamSize, selectedTools]);

  const updateTool = (
    index: number,
    field: keyof ToolSelection,
    value: string
  ) => {
    const updated = [...selectedTools];

    updated[index][field] = value;

    const currentTool = updated[index];

    const selectedToolData = aiTools.find(
      (tool) => tool.name === currentTool.tool
    );

    const selectedPlanData =
      selectedToolData?.plans.find(
        (plan) => plan.name === currentTool.plan
      );

    if (
      selectedPlanData &&
      Number(currentTool.seats) > 0
    ) {
      updated[index].spend = String(
        selectedPlanData.price *
        Number(currentTool.seats)
      );
    }

    setSelectedTools(updated);
  };

  const auditResults = selectedTools.map((tool) => {
    return calculateSavings(
      tool.plan,
      Number(tool.spend),
      Number(tool.seats)
    );
  });

  const totalSavings = auditResults.reduce(
    (acc, curr) => acc + curr.savings,
    0
  );

  const removeTool = (index: number) => {
    const updated = selectedTools.filter(
      (_, i) => i !== index
    );

    setSelectedTools(updated);
  };

  const addTool = () => {
    setSelectedTools([
      ...selectedTools,
      {
        tool: "",
        plan: "",
        spend: "",
        seats: "",
      },
    ]);
  };

  const downloadPDF = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold">
          AI Spend Audit
        </h1>

        <p className="text-gray-400 mt-4">
          Analyze your AI stack and discover savings
          opportunities.
        </p>

        <Card className="mt-10 p-6 bg-black border border-gray-700">
          <h2 className="text-2xl font-semibold mb-6 text-white">
            Company Details
          </h2>

          <Input
            type="number"
            placeholder="Team Size"
            value={teamSize}
            onChange={(e) =>
              setTeamSize(e.target.value)
            }
            className="bg-black border border-gray-700 text-white"
          />
        </Card>

        <div className="mt-10 space-y-6">
          <h2 className="text-2xl font-semibold">
            AI Tools
          </h2>

          {selectedTools.map((item, index) => (
            <Card
              key={index}
              className="p-6 bg-black border border-gray-700"
            >
              <div className="grid md:grid-cols-4 gap-4">
                <div>
                  <label className="text-sm text-gray-400">
                    Tool
                  </label>

                  <select
                    className="w-full mt-2 p-3 rounded-md bg-black border border-gray-700 text-white"
                    value={item.tool}
                    onChange={(e) =>
                      updateTool(
                        index,
                        "tool",
                        e.target.value
                      )
                    }
                  >
                    <option value="">
                      Select Tool
                    </option>

                    {aiTools.map((tool) => (
                      <option
                        key={tool.name}
                        value={tool.name}
                      >
                        {tool.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm text-gray-400">
                    Plan
                  </label>

                  <select
                    className="w-full mt-2 p-3 rounded-md bg-black border border-gray-700 text-white"
                    value={item.plan}
                    onChange={(e) =>
                      updateTool(
                        index,
                        "plan",
                        e.target.value
                      )
                    }
                  >
                    <option value="">
                      Select Plan
                    </option>

                    {(
                      aiTools.find(
                        (tool) =>
                          tool.name === item.tool
                      )?.plans || []
                    ).map((plan) => (
                      <option
                        key={plan.name}
                        value={plan.name}
                      >
                        {plan.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm text-gray-400">
                    Monthly Spend
                  </label>

                  <Input
                    type="number"
                    placeholder="$"
                    value={item.spend}
                    readOnly
                    className="mt-2 bg-black border border-gray-700 text-white"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400">
                    Seats
                  </label>

                  <Input
                    type="number"
                    placeholder="Seats"
                    value={item.seats}
                    onChange={(e) =>
                      updateTool(
                        index,
                        "seats",
                        e.target.value
                      )
                    }
                    className="bg-black border border-gray-700"
                  />
                </div>
              </div>

              <button
                onClick={() =>
                  removeTool(index)
                }
                className="mt-6 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-white"
              >
                Remove Tool
              </button>
            </Card>
          ))}

          <button
            onClick={addTool}
            className="bg-black text-white px-5 py-3 rounded-xl font-medium"
          >
            + Add Tool
          </button>

          <div
            id="audit-report"
            className="mt-10 space-y-4"
          >
            <h2 className="text-3xl font-bold">
              Audit Results
            </h2>

            <button
              onClick={downloadPDF}
              className="bg-blue-700 hover:bg-blue-800 px-5 py-3 rounded-xl font-medium"
            >
              Download PDF Report
            </button>

            <Card className="p-6 bg-green-900 border border-green-700">
              <h3 className="text-2xl font-semibold text-green-300">
                Estimated Monthly Savings
              </h3>

              <p className="text-5xl font-bold mt-4 text-white">
                ${totalSavings.toFixed(2)}
              </p>

              <p className="text-gray-300 mt-2">
                Annual Savings: $
                {(totalSavings * 12).toFixed(2)}
              </p>
            </Card>

            {auditResults.map((result, index) => (
              <Card
                key={index}
                className="p-5 bg-gray-900 border border-gray-700"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-white">
                    {selectedTools[index].tool ||
                      `Tool #${index + 1}`}{" "}
                    Audit
                  </h3>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${result.risk === "High"
                      ? "bg-red-600 text-white"
                      : result.risk === "Medium"
                        ? "bg-yellow-500 text-white"
                        : "bg-green-600 text-white"
                      }`}
                  >
                    {result.risk} Risk
                  </span>
                </div>

                <p className="text-gray-300 mt-4">
                  {result.recommendation}
                </p>

                <div className="mt-6 grid md:grid-cols-3 gap-4">
                  <div className="bg-black p-4 rounded-xl border border-gray-700">
                    <p className="text-sm text-gray-400">
                      Monthly Savings
                    </p>

                    <p className="text-2xl font-bold text-green-400">
                      ${result.savings}
                    </p>
                  </div>

                  <div className="bg-black p-4 rounded-xl border border-gray-700">
                    <p className="text-sm text-gray-400">
                      Optimized Spend
                    </p>

                    <p className="text-2xl font-bold text-white">
                      ${result.optimizedSpend}
                    </p>
                  </div>

                  <div className="bg-black p-4 rounded-xl border border-gray-700">
                    <p className="text-sm text-gray-400">
                      Annual Savings
                    </p>

                    <p className="text-2xl font-bold text-green-400">
                      $
                      {(
                        result.savings * 12
                      ).toFixed(2)}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}