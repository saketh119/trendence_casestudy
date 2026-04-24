import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('/automations', () => {
    return HttpResponse.json([
      { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
      { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
      { id: 'notify_slack', label: 'Notify Slack', params: ['channel', 'message'] }
    ]);
  }),

  http.post('/simulate', async ({ request }) => {
    const data = await request.json() as { nodes: any[], edges: any[] };
    const logs = [];
    
    const startNode = data.nodes.find(n => n.type === 'startNode');
    if (!startNode) {
      return HttpResponse.json({ success: false, logs: ['Error: No Start Node found in workflow.'] }, { status: 400 });
    }

    let currentNode = startNode;
    let maxSteps = 50;
    let step = 0;
    let visited = new Set();
    
    while (currentNode && step < maxSteps) {
      if (visited.has(currentNode.id)) {
         logs.push(`[Error] Cycle detected at node: ${currentNode.data.title || currentNode.type}`);
         break;
      }
      visited.add(currentNode.id);
      logs.push(`[Step ${step + 1}] Executing ${currentNode.type}: ${currentNode.data.title || 'Untitled'}`);
      
      if (currentNode.type === 'automatedStepNode') {
         logs.push(`   -> Performing automated action: ${currentNode.data.actionId || 'None'}`);
      }
      
      if (currentNode.type === 'endNode') {
         logs.push(`[Success] Workflow reached End Node. Message: ${currentNode.data.endMessage || 'None'}`);
         break;
      }
      
      const outgoingEdges = data.edges.filter(e => e.source === currentNode.id);
      if (outgoingEdges.length === 0 && currentNode.type !== 'endNode') {
         logs.push(`[Warning] Workflow stopped abruptly. No outgoing connections from node: ${currentNode.data.title || currentNode.type}`);
         break;
      }
      
      if (outgoingEdges.length > 0) {
         const nextNodeId = outgoingEdges[0].target;
         currentNode = data.nodes.find(n => n.id === nextNodeId);
      } else {
         currentNode = null;
      }
      step++;
    }
    
    return HttpResponse.json({ success: true, logs });
  })
];
