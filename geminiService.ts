import { GoogleGenAI, Type } from "@google/genai";
import type { Activity } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const activitySchema = {
    type: Type.OBJECT,
    properties: {
        titulo: {
            type: Type.STRING,
            description: "Um nome criativo e curto para a atividade."
        },
        faixa_etaria: {
            type: Type.STRING,
            description: "A faixa etária recomendada para a atividade, por exemplo, 'Todas as idades' ou 'Iniciantes'."
        },
        passos: {
            type: Type.ARRAY,
            description: "Uma lista de 3 a 4 passos simples explicando como realizar a atividade.",
            items: {
                type: Type.STRING
            }
        },
    },
    required: ["titulo", "faixa_etaria", "passos"],
};

export const generateActivity = async (): Promise<Activity> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Crie uma atividade lúdica e simples para iniciantes de qualquer idade, focada em desenvolver a coordenação motora para a caminhada e o salto. A atividade pode ser um preparatório para o salto triplo. A atividade deve ser divertida, fácil de explicar e focar no desenvolvimento de equilíbrio, força e sequência de movimentos. Descreva-a com um título, uma faixa etária sugerida (ex: 'Todas as idades') e 3 a 4 passos curtos. Retorne a resposta como um objeto JSON.",
            config: {
                responseMimeType: "application/json",
                responseSchema: activitySchema,
            },
        });
        
        const text = response.text.trim();
        const activityData = JSON.parse(text);

        // Basic validation
        if (
            !activityData.titulo ||
            !activityData.faixa_etaria ||
            !Array.isArray(activityData.passos)
        ) {
            throw new Error("Formato de resposta da API inválido.");
        }
        
        return activityData as Activity;

    } catch (error) {
        console.error("Erro ao gerar atividade com a API Gemini:", error);
        throw new Error("Falha na comunicação com o serviço de IA.");
    }
};