import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const dedent = (str: TemplateStringsArray) => {
  const lines = str[0].split('\n');
  const indent = lines[1].match(/^\s*/)?.[0].length || 0;
  return lines
    .map((line) => line.substring(indent))
    .join('\n')
    .trim();
};

async function main() {
  await prisma.user.deleteMany({});
  await prisma.tag.deleteMany({});
  await prisma.problem.deleteMany({});

  await prisma.user.create({
    data: {
      name: 'Rohan Pandey',
      email: 'rohan@gmail.com',
      password: await bcrypt.hash('welcome', 10),
    },
  });

  await prisma.user.create({
    data: {
      name: 'Anoop Singh',
      email: 'anoop@gmail.com',
      password: await bcrypt.hash('welcome', 10),
    },
  });

  const tagMath = await prisma.tag.create({
    data: {
      name: 'Math',
      description: 'Problems related to mathematics',
    },
  });

  const tagAlgo = await prisma.tag.create({
    data: {
      name: 'Algorithms',
      description: 'Algorithmic challenges',
    },
  });

  const largeDescription = dedent`
    # The Sum of Two Numbers Problem

    This is a very large and detailed description for the "Sum of Two Numbers" problem. It's meant to simulate a comprehensive README file with extensive explanations, examples, and technical details.

    ## Problem Statement

    Given an array of integers \`nums\` and an integer \`target\`, return the indices of the two numbers such that they add up to \`target\`.

    You may assume that each input would have exactly one solution, and you may not use the same element twice.

    You can return the answer in any order.

    ### Example 1:

    **Input:** \`nums = [2, 7, 11, 15]\`, \`target = 9\`
    **Output:** \`[0, 1]\`
    **Explanation:** Because \`nums[0] + nums[1] == 9\`, we return \`[0, 1]\`.

    ### Example 2:

    **Input:** \`nums = [3, 2, 4]\`, \`target = 6\`
    **Output:** \`[1, 2]\`
    **Explanation:** Because \`nums[1] + nums[2] == 6\`, we return \`[1, 2]\`.

    ### Example 3:

    **Input:** \`nums = [3, 3]\`, \`target = 6\`
    **Output:** \`[0, 1]\`
    **Explanation:** Because \`nums[0] + nums[1] == 6\`, we return \`[0, 1]\`.

    ## Constraints

    -   \`2 <= nums.length <= 10^4\`
    -   \`-10^9 <= nums[i] <= 10^9\`
    -   \`-10^9 <= target <= 10^9\`
    -   Only one valid answer exists.

    ## Solution Approaches

    ### Brute Force

    The most straightforward approach is to iterate through each element and check if a complement exists that equals the target.

    \`\`\`python
    def twoSum(nums, target):
        n = len(nums)
        for i in range(n):
            for j in range(i + 1, n):
                if nums[i] + nums[j] == target:
                    return [i, j]
    \`\`\`

    -   **Time Complexity:** O(n^2)
    -   **Space Complexity:** O(1)

    ### Hash Map (Optimal)

    A more efficient solution uses a hash map (or dictionary) to store elements as we iterate. For each element, we check if its complement (\`target - current_element\`) is already in the hash map.

    \`\`\`python
    def twoSum(nums, target):
        num_map = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in num_map:
                return [num_map[complement], i]
            num_map[num] = i
    \`\`\`

    -   **Time Complexity:** O(n)
    -   **Space Complexity:** O(n)

    ## Conclusion

    This problem is a classic introduction to hash map-based solutions for algorithmic challenges. It demonstrates how using an auxiliary data structure can significantly improve time complexity.
  `;

  const problem1 = await prisma.problem.create({
    data: {
      title: 'Sum of Two Numbers',
      slug: 'sum-of-two-numbers',
      description: largeDescription,
      difficulty: 'Easy',
      acceptance: 95.0,
      example_test_cases: { input: [1, 2], output: 3 },
      constraints: { min: 0, max: 1000 },
      time_limit: 1.0,
      memory_limit: 256,
      tags: {
        connect: [{ id: tagMath.id }, { id: tagAlgo.id }],
      },
    },
  });

  const problem2 = await prisma.problem.create({
    data: {
      title: 'Fibonacci Sequence',
      slug: 'fibonacci-sequence',
      description: 'Generate the first N Fibonacci numbers.',
      difficulty: 'Medium',
      acceptance: 85.0,
      example_test_cases: { input: 5, output: [0, 1, 1, 2, 3] },
      constraints: { n_max: 50 },
      time_limit: 1.0,
      memory_limit: 256,
      tags: {
        connect: [{ id: tagMath.id }, { id: tagAlgo.id }],
      },
    },
  });

  console.log('Seed data created successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
